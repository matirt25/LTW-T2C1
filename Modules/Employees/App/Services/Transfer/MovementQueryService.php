<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Transfer;

use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\MovementChangeType;
use Modules\Employees\App\Enums\MovementStatus;
use Modules\Employees\App\Models\Company;
use Modules\Employees\App\Models\Department;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\EmployeeWorkHistory;
use Modules\Employees\App\Models\IntegrationHandoff;
use Modules\Employees\App\Models\Position;

/**
 * CQRS Read-Side Query Service for HR-FR-02 (Movements & Historical Structure Report).
 */
final class MovementQueryService
{
    public function __construct(
        private readonly WorkHistoryTimelineManager $timeline,
    ) {}

    public function paginateVisible(
        User $user,
        string $search = '',
        string $status = '',
        string $changeType = '',
    ): LengthAwarePaginator {
        Gate::forUser($user)->authorize('viewAny', EmployeeMovement::class);

        $query = EmployeeMovement::query()
            ->with(['employee', 'targetDepartment', 'targetPosition', 'targetManager'])
            ->visibleTo($user)
            ->searchInsensitive($search);

        if ($status !== '' && in_array($status, MovementStatus::values(), true)) {
            $query->where('status', $status);
        }

        if ($changeType !== '' && in_array($changeType, MovementChangeType::values(), true)) {
            $query->where('change_type', $changeType);
        }

        return $query
            ->latest()
            ->paginate((int) config('employees_options.page_size', 15))
            ->withQueryString();
    }

    public function findMovementOrFail(string $movementId): EmployeeMovement
    {
        abort_unless(Str::isUuid($movementId), 404);

        return EmployeeMovement::query()->findOrFail($movementId);
    }

    public function loadDetailForUser(User $user, EmployeeMovement $movement): EmployeeMovement
    {
        Gate::forUser($user)->authorize('view', $movement);

        return $movement->load([
            'employee.company',
            'employee.department',
            'employee.position',
            'employee.manager',
            'parentMovement',
            'childAdjustments',
            'targetCompany',
            'targetDepartment',
            'targetPosition',
            'targetManager',
            'creator',
            'approver',
            'applier',
            'reconciler',
            'workHistory',
            'audits.actor',
        ]);
    }

    /**
     * Load Planning handoffs linked to a movement (matched by idempotency key prefix).
     *
     * @return \Illuminate\Database\Eloquent\Collection<int, IntegrationHandoff>
     */
    public function handoffsForMovement(EmployeeMovement $movement): \Illuminate\Database\Eloquent\Collection
    {
        return IntegrationHandoff::query()
            ->where('source_employee_id', $movement->employee_id)
            ->where('handoff_type', 'organization_movement_sync')
            ->latest()
            ->get()
            ->filter(static function (IntegrationHandoff $h) use ($movement): bool {
                $payload = is_array($h->payload) ? $h->payload : [];
                $inner = is_array($payload['payload'] ?? null) ? $payload['payload'] : $payload;
                return ($inner['movement_id'] ?? $payload['movement_id'] ?? $payload['source_id'] ?? null) === $movement->id;
            })
            ->values();
    }

    /**
     * Resolve effective work structure at a specific date (`as_of_date`) scoped by user ACL.
     *
     * @return array{as_of_date: string, records: list<array<string, mixed>>, timeline: \Illuminate\Database\Eloquent\Collection<int, EmployeeWorkHistory>|null, selected_employee: Employee|null}
     */
    public function historicalStructureReport(User $user, string $asOfDate, ?string $employeeId = null): array
    {
        Gate::forUser($user)->authorize('viewAny', EmployeeMovement::class);

        $selectedEmployee = null;
        $timeline = null;

        if ($employeeId !== null && $employeeId !== '') {
            abort_unless(Str::isUuid($employeeId), 404);
            $selectedEmployee = Employee::query()->findOrFail($employeeId);
            Gate::forUser($user)->authorize('view', $selectedEmployee);

            $resolved = $this->timeline->resolveAtDate($selectedEmployee, $asOfDate);
            $timeline = EmployeeWorkHistory::query()
                ->with(['company', 'department', 'position', 'manager', 'movement'])
                ->where('employee_id', $selectedEmployee->id)
                ->orderByDesc('valid_from')
                ->get();

            return [
                'as_of_date' => $asOfDate,
                'records' => $resolved !== null ? [$resolved] : [],
                'timeline' => $timeline,
                'selected_employee' => $selectedEmployee,
            ];
        }

        $visibleEmployees = Employee::query()
            ->with(['company', 'department', 'position', 'manager'])
            ->visibleTo($user)
            ->orderBy('employee_code')
            ->get();

        $records = [];
        foreach ($visibleEmployees as $emp) {
            $snapshot = $this->timeline->resolveAtDate($emp, $asOfDate);
            if ($snapshot !== null) {
                $records[] = $snapshot;
            }
        }

        return [
            'as_of_date' => $asOfDate,
            'records' => $records,
            'timeline' => null,
            'selected_employee' => null,
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function formOptions(User $user): array
    {
        return [
            'employees' => Employee::query()
                ->with(['company', 'department', 'position', 'manager'])
                ->where('status', EmployeeStatus::Active->value)
                ->visibleTo($user)
                ->orderBy('employee_code')
                ->get(),
            'companies' => Company::query()->where('is_active', true)->orderBy('name')->get(),
            'departments' => Department::query()->where('is_active', true)->orderBy('name')->get(),
            'positions' => Position::query()->where('is_active', true)->where('is_approved', true)->orderBy('title')->get(),
            'managers' => Employee::query()
                ->where('status', EmployeeStatus::Active->value)
                ->orderBy('full_name')
                ->get(['id', 'employee_code', 'full_name']),
            'changeTypes' => MovementChangeType::cases(),
        ];
    }
}
