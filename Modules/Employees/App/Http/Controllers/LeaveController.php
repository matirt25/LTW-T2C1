<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Controllers;

use Illuminate\Http\Request;
use Modules\Employees\App\Http\WorkflowResponses;
use Illuminate\Support\Facades\DB;
use Modules\Employees\App\Http\Requests\LeaveWorkflowRequest;
use Modules\Employees\App\Models\LeaveRequest;
use Modules\Employees\App\Policies\LeavePolicy;
use Modules\Employees\App\Services\Leave\LeaveDays;
use Modules\Employees\App\Services\Leave\LeaveWorkflow;
use Modules\Employees\App\Services\EmployeeHandoff;

final class LeaveController
{
    public function __construct(private LeavePolicy $policy, private LeaveWorkflow $workflow) {}

    public function index(Request $request)
    {
        $user = $request->user();
        $visible = $this->policy->visible($user)->select('id');
        $query = $this->policy->visibleRequests($user)->with('employee:id,full_name,employee_code');
        $filter = $request->validate(['q' => 'nullable|string|max:100', 'status' => 'nullable|string|max:40',
            'page' => 'sometimes|integer|min:1', 'per_page' => 'sometimes|integer|min:1|max:100']);
        if (!empty($filter['q'])) {
            $query->whereHas('employee', fn ($q) => $q->where(fn ($q) => $q
                ->where('full_name','like','%'.$filter['q'].'%')->orWhere('employee_code', $filter['q'])));
        }
        if (!empty($filter['status'])) {
            $query->where('status', $filter['status']);
        }
        $records = $query->latest('updated_at')->orderBy('id')->paginate((int) ($filter['per_page'] ?? 15))->withQueryString();
        if ($request->expectsJson()) {
            return WorkflowResponses::success($records->getCollection()->map(fn ($item) => $this->summary($item)),
                ['page' => $records->currentPage(), 'per_page' => $records->perPage(), 'total' => $records->total()]);
        }
        $options = DB::table('hr_leave_policies')->where('approved', true)->get();
        $alerts = DB::table('hr_leave_audits')->where('notify_user_id', $user->id)
            ->whereIn('record_id', $this->policy->visibleRequests($user)
                ->whereColumn('emp_leave_requests.version', 'hr_leave_audits.version')->select('id'))
            ->where('action','!=','create')->latest('id')->limit(3)->get();
        $mine = $this->policy->staff($user);
        $balances = DB::table('hr_leave_balances')->where('employee_id', $mine->id)
            ->orderByDesc('starts_at')->limit(12)->get();
        $calendar = LeaveRequest::whereIn('employee_id', $visible)
            ->whereIn('status', ['approved','cancellation_requested'])->where('ends_at','>',now('UTC'))
            ->with('employee:id,full_name')->orderBy('starts_at')->limit(12)->get();
        return view('employees::leaves.index', compact('records','mine','options','alerts','calendar','balances'));
    }

    private function find(Request $request, string $id): LeaveRequest
    {
        $record = LeaveRequest::findOrFail($id);
        abort_unless($this->policy->visibleRequests($request->user())->whereKey($record->id)->exists(), 403);
        return $record;
    }

    public function availability(Request $request)
    {
        $range = $request->validate([
            'employee_id' => ['required','uuid'],
            'from' => ['required','date_format:Y-m-d\\TH:i:sP'],
            'to' => ['required','date_format:Y-m-d\\TH:i:sP','after:from'],
        ]);
        abort_unless($this->policy->visible($request->user())->whereKey($range['employee_id'])->exists(), 403);
        $start = \Carbon\CarbonImmutable::parse($range['from'])->utc();
        $end = \Carbon\CarbonImmutable::parse($range['to'])->utc();
        $intervals = LeaveRequest::where('employee_id', $range['employee_id'])
            ->whereIn('status', ['approved','cancellation_requested'])
            ->where('starts_at', '<', $end)->where('ends_at', '>', $start)
            ->orderBy('starts_at')->get(['starts_at','ends_at','version']);
        return WorkflowResponses::success(['has_approved_leave' => $intervals->isNotEmpty(),
            'timezone' => 'UTC', 'intervals' => $intervals]);
    }

    public function show(Request $request, string $record)
    {
        $item = $this->find($request, $record);
        $actions = $this->policy->actions($request->user(), $item);
        $history = DB::table('hr_leave_audits')->where('record_id', $record)->orderByDesc('version')->get();
        $sync = DB::table('emp_integration_handoffs')->where('idempotency_key', 'like', EmployeeHandoff::keyPrefix($record).'%')
            ->orderByDesc('source_version')->get(['target_module','status','status_reason','source_version']);
        if ($request->expectsJson()) {
            return WorkflowResponses::success($this->summary($item) + ['actions' => $actions, 'sync' => $sync]);
        }
        $entries = DB::table('hr_leave_transactions')->where('request_id', $record)
            ->orderBy('created_at')->orderBy('reason_code')->get();
        $mine = $this->policy->staff($request->user());
        $preview = in_array('submit', $actions, true) ? $this->workflow->preview($item) : null;
        $reconciliation = $this->workflow->approverReconciliationNote($item);
        $reassignCandidates = collect();
        if (in_array('reassign', $actions, true)) {
            $reassignCandidates = \Modules\Employees\App\Models\Employee::query()
                ->where('company_id', $mine->company_id)->where('status', 'active')->whereNotNull('user_id')->with('user')
                ->get()->filter(fn ($e) => $e->id !== $item->employee_id && $e->user
                    && $e->user->can('access Employees') && $e->user->can('employees.leave.approve'))
                ->map(fn ($e) => ['id' => $e->user_id, 'name' => $e->full_name])->values();
        }
        return view('employees::leaves.show', compact('item','actions','history','sync','entries','mine','preview','reconciliation','reassignCandidates'));
    }

    public function store(LeaveWorkflowRequest $request)
    {
        $data = $request->workflowData();
        if ($request->routeIs('modules.employees.leaves.store')) {
            $mine = $this->policy->staff($request->user());
            // A tab can still contain another employee's form after a login change.
            if ($data['employee_id'] !== $mine->id) {
                return redirect()->route('modules.employees.leaves.index')
                    ->withErrors(['employee_id' => 'Tài khoản đã thay đổi. Kiểm tra tên nhân viên rồi tạo lại đơn.']);
            }
            $data['employee_id'] = $mine->id;
        }
        $item = $this->workflow->create($request->user(), $data);
        return $this->result($request, $item);
    }

    public function decide(LeaveWorkflowRequest $request, string $record, string $action)
    {
        $item = $this->workflow->decide($request->user(), $record, $action, $request->workflowData());
        return $this->result($request, $item);
    }

    private function result(Request $request, LeaveRequest $item)
    {
        $message = match ($item->status->value) {
            'draft' => 'Đã lưu bản nháp. Đơn chưa được gửi cho quản lý.',
            'pending_approval' => 'Đã gửi đơn cho quản lý duyệt.',
            default => 'Đã lưu hồ sơ.',
        };
        if (!$request->expectsJson() && !$this->policy->visibleRequests($request->user())->whereKey($item->id)->exists()) {
            return redirect()->route('modules.employees.leaves.index')->with('success', $message);
        }
        return $request->expectsJson() ? WorkflowResponses::success($this->summary($item))
            : redirect()->route('modules.employees.leaves.show', $item->id)->with('success', $message);
    }

    private function summary(LeaveRequest $item): array
    {
        return $item->only(['id','employee_id','type_code','version','status',
            'starts_at','ends_at','timezone','charged_minutes','shift_conflict','approver_id'])
            + [
                'charged_days' => LeaveDays::fromLedger($item->charged_minutes),
                'approver_reconciliation' => $this->workflow->approverReconciliationNote($item),
            ];
    }
}
