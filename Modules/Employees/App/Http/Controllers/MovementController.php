<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Controllers;

use App\Http\Controllers\Controller;
use Carbon\CarbonImmutable;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Illuminate\View\View;
use Modules\Employees\App\DTOs\ProposeMovementData;
use Modules\Employees\App\Enums\MovementChangeType;
use Modules\Employees\App\Enums\MovementStatus;
use Modules\Employees\App\Exceptions\MovementConflictException;
use Modules\Employees\App\Http\Requests\ApplyMovementRequest;
use Modules\Employees\App\Http\Requests\ApproveMovementRequest;
use Modules\Employees\App\Http\Requests\CancelMovementRequest;
use Modules\Employees\App\Http\Requests\ProposeMovementRequest;
use Modules\Employees\App\Http\Requests\RejectMovementRequest;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Services\Transfer\MovementQueryService;
use Modules\Employees\App\Services\Transfer\MovementService;

final class MovementController extends Controller
{
    public function __construct(
        private readonly MovementService $service,
        private readonly MovementQueryService $queries,
    ) {}

    public function index(Request $request): View
    {
        $search = trim((string) $request->query('q', ''));
        $status = trim((string) $request->query('status', ''));
        $changeType = trim((string) $request->query('change_type', ''));

        return view('employees::transfers.index', [
            'movements' => $this->queries->paginateVisible($request->user(), $search, $status, $changeType),
            'search' => $search,
            'selectedStatus' => $status,
            'selectedChangeType' => $changeType,
            'statuses' => MovementStatus::cases(),
            'changeTypes' => MovementChangeType::cases(),
        ]);
    }

    public function create(Request $request): View
    {
        Gate::forUser($request->user())->authorize('create', EmployeeMovement::class);

        $parentId = trim((string) $request->query('parent_movement_id', ''));
        $parentMovement = ($parentId !== '' && Str::isUuid($parentId))
            ? $this->queries->findMovementOrFail($parentId)
            : null;

        return view('employees::transfers.create', [
            ...$this->queries->formOptions($request->user()),
            'idempotencyKey' => (string) Str::uuid(),
            'parentMovement' => $parentMovement,
        ]);
    }

    public function store(ProposeMovementRequest $request): RedirectResponse
    {
        try {
            $movement = $this->service->propose(
                $request->user(),
                ProposeMovementData::fromArray($request->validated())
            );
        } catch (MovementConflictException $e) {
            return back()->withInput()->withErrors(['effective_date' => $e->getMessage()]);
        }

        return redirect()
            ->route('modules.employees.transfers.show', $movement->id)
            ->with('status', 'Đã tạo đề nghị điều chuyển / biến động nhân sự thành công.');
    }

    public function show(Request $request, string $movementId): View
    {
        $movement = $this->queries->loadDetailForUser(
            $request->user(),
            $this->queries->findMovementOrFail($movementId)
        );

        return view('employees::transfers.show', [
            'movement' => $movement,
            'handoffs' => $this->queries->handoffsForMovement($movement),
            'isDueForApply' => $movement->status === MovementStatus::Approved
                && $movement->effective_date !== null
                && ! CarbonImmutable::parse($movement->effective_date->toDateString())->gt(CarbonImmutable::today()),
        ]);
    }

    public function approve(ApproveMovementRequest $request, string $movementId): RedirectResponse
    {
        $movement = $this->queries->findMovementOrFail($movementId);
        $validated = $request->validated();

        try {
            $updated = $this->service->approve(
                actor: $request->user(),
                movement: $movement,
                expectedVersion: (int) $validated['version'],
                decisionReason: $validated['decision_reason'] ?? null,
                reconciliationNote: $validated['reconciliation_note'] ?? null,
            );
        } catch (MovementConflictException $e) {
            return back()->withErrors(['version' => $e->getMessage()]);
        }

        $msg = $updated->status === MovementStatus::Applied
            ? 'Đã duyệt và áp dụng biến động nhân sự, lưu lịch sử hiệu lực và tạo đồng bộ Planning (pending).'
            : 'Đã phê duyệt biến động tương lai; hệ thống sẽ chỉ áp dụng khi đến ngày hiệu lực '.$updated->effective_date?->format('d/m/Y').'.';

        return redirect()->route('modules.employees.transfers.show', $movement->id)->with('status', $msg);
    }

    public function reject(RejectMovementRequest $request, string $movementId): RedirectResponse
    {
        $movement = $this->queries->findMovementOrFail($movementId);
        $validated = $request->validated();

        try {
            $this->service->reject($request->user(), $movement, (int) $validated['version'], (string) $validated['reason']);
        } catch (MovementConflictException $e) {
            return back()->withErrors(['version' => $e->getMessage()]);
        }

        return redirect()
            ->route('modules.employees.transfers.show', $movement->id)
            ->with('status', 'Đã từ chối đề nghị biến động và lưu lại lý do.');
    }

    public function cancel(CancelMovementRequest $request, string $movementId): RedirectResponse
    {
        $movement = $this->queries->findMovementOrFail($movementId);
        $validated = $request->validated();

        try {
            $this->service->cancel($request->user(), $movement, (int) $validated['version'], (string) $validated['reason']);
        } catch (MovementConflictException $e) {
            return back()->withErrors(['version' => $e->getMessage()]);
        }

        return redirect()
            ->route('modules.employees.transfers.show', $movement->id)
            ->with('status', 'Đã hủy đề nghị biến động.');
    }

    public function apply(ApplyMovementRequest $request, string $movementId): RedirectResponse
    {
        $movement = $this->queries->findMovementOrFail($movementId);
        $validated = $request->validated();

        try {
            $this->service->applyDueMovement($request->user(), $movement, (int) $validated['version']);
        } catch (MovementConflictException $e) {
            return back()->withErrors(['version' => $e->getMessage()]);
        }

        return redirect()
            ->route('modules.employees.transfers.show', $movement->id)
            ->with('status', 'Đã áp dụng biến động nhân sự và cập nhật lịch sử cơ cấu.');
    }

    public function historyReport(Request $request): View
    {
        $asOfDate = trim((string) $request->query('as_of_date', CarbonImmutable::today()->toDateString()));
        if (! preg_match('/^\d{4}-\d{2}-\d{2}$/', $asOfDate)) {
            $asOfDate = CarbonImmutable::today()->toDateString();
        }
        $employeeId = trim((string) $request->query('employee_id', ''));

        $report = $this->queries->historicalStructureReport(
            user: $request->user(),
            asOfDate: $asOfDate,
            employeeId: $employeeId !== '' ? $employeeId : null,
        );

        return view('employees::reports.history', [
            ...$report,
            'employees' => $this->queries->formOptions($request->user())['employees'],
            'selectedEmployeeId' => $employeeId,
        ]);
    }
}
