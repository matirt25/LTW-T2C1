<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Controllers;

use Illuminate\Http\Request;
use Modules\Employees\App\Http\WorkflowResponses;
use Illuminate\Support\Facades\DB;
use Modules\Employees\App\Http\Requests\ContractWorkflowRequest;
use Modules\Employees\App\Models\ContractVersion;
use Modules\Employees\App\Policies\ContractPolicy;
use Modules\Employees\App\Services\Contract\ContractWorkflow;
use Modules\Employees\App\Services\EmployeeHandoff;

final class ContractController
{
    public function __construct(private ContractPolicy $policy, private ContractWorkflow $workflow) {}

    public function index(Request $request)
    {
        $user = $request->user();
        $visible = $this->policy->visibleContracts($user);
        $query = (clone $visible)->with('employee:id,full_name,employee_code');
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
        $employees = $this->policy->visible($user, true)->where('status', 'active')
            ->orderBy('full_name')->get(['id','employee_code','full_name']);
        $options = DB::table('hr_contract_templates')->where('approved', true)->get();
        $statuses = $this->policy->visibleStatuses($user);
        $alerts = DB::table('hr_contract_audits')->where('notify_user_id', $user->id)
            ->whereIn('record_id', (clone $visible)->select('id'))
            ->whereIn('after_status', $statuses)
            ->where('action','!=','create')->latest('id')->limit(3)->get();
        $renew = $request->filled('renew') ? $this->find($request, $request->query('renew')) : null;
        $reminders = $visible->whereNotNull('reminded_at')
            ->where('status','active')->orderBy('valid_to')->limit(10)->get();
        return view('employees::contracts.index', compact('records','employees','options','alerts','renew','reminders','statuses'));
    }

    private function find(Request $request, string $id): ContractVersion
    {
        $record = $this->policy->visibleContracts($request->user())->find($id);
        return $record ?? abort(ContractVersion::whereKey($id)->exists() ? 403 : 404);
    }

    public function show(Request $request, string $record)
    {
        $item = $this->find($request, $record);
        $actions = $this->policy->actions($request->user(), $item);
        $sync = DB::table('emp_integration_handoffs')->where('idempotency_key', 'like', EmployeeHandoff::keyPrefix($record).'%')
            ->orderByDesc('source_version')->get(['target_module','status','status_reason','source_version']);
        if ($request->expectsJson()) {
            return WorkflowResponses::success($this->summary($item) + ['actions' => $actions, 'sync' => $sync]);
        }
        $history = DB::table('hr_contract_audits')->where('record_id', $record)
            ->whereIn('after_status', $this->policy->visibleStatuses($request->user()))
            ->orderByDesc('version')->get();
        $versions = $this->policy->visibleContracts($request->user())->where('employee_id', $item->employee_id)
            ->where('contract_id', $item->contract_id ?? $record)->orderByDesc('version_no')->get();
        return view('employees::contracts.show', compact('item','actions','history','sync','versions'));
    }

    public function store(ContractWorkflowRequest $request)
    {
        $item = $this->workflow->create($request->user(), $request->workflowData());
        return $this->result($request, $item);
    }

    public function decide(ContractWorkflowRequest $request, string $record, string $action)
    {
        $item = $this->workflow->decide($request->user(), $record, $action, $request->workflowData());
        return $this->result($request, $item);
    }

    public function download(Request $request, string $record)
    {
        $item = $this->find($request, $record);
        abort_unless($item->employee->user_id == $request->user()->id
            || $request->user()->can('employees.contract.download'), 403);
        $digest = DB::table('hr_contract_files')->where('contract_id',$record)->value('digest');
        abort_unless($digest && $item->signed_document_ref, 404);
        $bytes = \Illuminate\Support\Facades\Storage::disk('local')->get($item->signed_document_ref);
        abort_unless($bytes && hash_equals($digest, hash('sha256',$bytes)), 409, 'Cần đối soát tệp.');
        return response($bytes, 200, [
            'Content-Type' => 'application/pdf', 'Cache-Control' => 'private, no-store',
            'Content-Disposition' => 'attachment; filename="contract-'.$record.'.pdf"',
        ]);
    }

    private function result(Request $request, ContractVersion $item)
    {
        return $request->expectsJson() ? WorkflowResponses::success($this->summary($item))
            : redirect()->route('modules.employees.contracts.show', $item->id)->with('success', 'Đã lưu hồ sơ.');
    }

    private function summary(ContractVersion $item): array
    {
        return $item->only(['id','employee_id','type_code','version','status',
            'valid_from','valid_to','previous_version_id','version_no','reminded_at']);
    }
}
