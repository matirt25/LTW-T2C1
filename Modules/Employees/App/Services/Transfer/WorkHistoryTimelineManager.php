<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Transfer;

use App\Models\User;
use Carbon\CarbonImmutable;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\EmployeeWorkHistory;

/**
 * Maintains effective-dated work history intervals (`valid_from` .. `valid_to`)
 * so reports for any past date (`as_of_date`) always return the exact structure effective then.
 */
final class WorkHistoryTimelineManager
{
    /**
     * Guarantee that an active employee from HR-FR-01 has a baseline timeline slice
     * before any movement mutates `emp_employees`.
     */
    public function ensureBaselineHistory(Employee $employee, User $actor): EmployeeWorkHistory
    {
        $existing = EmployeeWorkHistory::query()
            ->where('employee_id', $employee->id)
            ->orderBy('valid_from')
            ->first();

        if ($existing !== null) {
            return $existing;
        }

        $baselineFrom = ($employee->effective_date ?? $employee->start_date)->toDateString();

        return EmployeeWorkHistory::query()->create([
            'employee_id' => $employee->id,
            'movement_id' => null,
            'company_id' => $employee->company_id,
            'department_id' => $employee->department_id,
            'position_id' => $employee->position_id,
            'job_title' => $employee->job_title,
            'manager_id' => $employee->manager_id,
            'valid_from' => $baselineFrom,
            'valid_to' => null,
            'source_type' => 'onboarding',
            'change_reason' => 'Hồ sơ công việc ban đầu từ tiếp nhận nhân viên mới',
            'recorded_by' => $employee->approved_by ?? $employee->created_by ?? $actor->id,
        ]);
    }

    /**
     * Insert an applied movement slice onto the effective-dated timeline without overwriting past intervals.
     * Returns true if this slice is now the latest open-ended active structure (`valid_to === null`).
     */
    public function recordAppliedMovement(Employee $employee, EmployeeMovement $movement, User $actor): EmployeeWorkHistory
    {
        $this->ensureBaselineHistory($employee, $actor);

        $effective = CarbonImmutable::parse($movement->effective_date->toDateString())->startOfDay();
        $effectiveStr = $effective->toDateString();
        $dayBeforeStr = $effective->subDay()->toDateString();

        // Find the slice that covers `effective_date` (or immediately precedes it).
        $previousSlice = EmployeeWorkHistory::query()
            ->where('employee_id', $employee->id)
            ->whereDate('valid_from', '<', $effectiveStr)
            ->orderByDesc('valid_from')
            ->lockForUpdate()
            ->first();

        // Find any later slice (possible in retroactive insertions).
        $nextSlice = EmployeeWorkHistory::query()
            ->where('employee_id', $employee->id)
            ->whereDate('valid_from', '>', $effectiveStr)
            ->orderBy('valid_from')
            ->lockForUpdate()
            ->first();

        if ($previousSlice !== null) {
            $previousSlice->update(['valid_to' => $dayBeforeStr]);
        }

        $newValidTo = $nextSlice !== null
            ? CarbonImmutable::parse($nextSlice->valid_from->toDateString())->subDay()->toDateString()
            : null;

        return EmployeeWorkHistory::query()->create([
            'employee_id' => $employee->id,
            'movement_id' => $movement->id,
            'company_id' => $movement->target_company_id,
            'department_id' => $movement->target_department_id,
            'position_id' => $movement->target_position_id,
            'job_title' => $movement->target_job_title,
            'manager_id' => $movement->target_manager_id,
            'valid_from' => $effectiveStr,
            'valid_to' => $newValidTo,
            'source_type' => 'movement',
            'change_reason' => $movement->reason,
            'recorded_by' => $actor->id,
        ]);
    }

    /**
     * Resolve an employee's effective work structure at any given date (`as_of_date`).
     *
     * @return array<string, mixed>|null
     */
    public function resolveAtDate(Employee $employee, string $asOfDate): ?array
    {
        $slice = EmployeeWorkHistory::query()
            ->with(['company', 'department', 'position', 'manager', 'movement'])
            ->where('employee_id', $employee->id)
            ->effectiveAt($asOfDate)
            ->orderByDesc('valid_from')
            ->first();

        if ($slice !== null) {
            return [
                'source' => $slice->source_type,
                'movement_id' => $slice->movement_id,
                'employee_id' => $employee->id,
                'employee_code' => $employee->employee_code,
                'full_name' => $employee->full_name,
                'as_of_date' => $asOfDate,
                'valid_from' => $slice->valid_from->toDateString(),
                'valid_to' => $slice->valid_to?->toDateString(),
                'company_id' => $slice->company_id,
                'company_code' => $slice->company?->code,
                'company_name' => $slice->company?->name,
                'department_id' => $slice->department_id,
                'department_code' => $slice->department?->code,
                'department_name' => $slice->department?->name,
                'position_id' => $slice->position_id,
                'position_code' => $slice->position?->code,
                'position_title' => $slice->position?->title,
                'job_title' => $slice->job_title,
                'manager_id' => $slice->manager_id,
                'manager_code' => $slice->manager?->employee_code,
                'manager_name' => $slice->manager?->full_name,
            ];
        }

        // Fallback if employee has no movements yet and `as_of_date` is on/after initial onboarding effective date.
        $hasAnyHistory = EmployeeWorkHistory::query()->where('employee_id', $employee->id)->exists();
        $initialFrom = ($employee->effective_date ?? $employee->start_date)?->toDateString();

        if (! $hasAnyHistory && $initialFrom !== null && $asOfDate >= $initialFrom) {
            $employee->loadMissing(['company', 'department', 'position', 'manager']);

            return [
                'source' => 'onboarding_baseline',
                'movement_id' => null,
                'employee_id' => $employee->id,
                'employee_code' => $employee->employee_code,
                'full_name' => $employee->full_name,
                'as_of_date' => $asOfDate,
                'valid_from' => $initialFrom,
                'valid_to' => null,
                'company_id' => $employee->company_id,
                'company_code' => $employee->company?->code,
                'company_name' => $employee->company?->name,
                'department_id' => $employee->department_id,
                'department_code' => $employee->department?->code,
                'department_name' => $employee->department?->name,
                'position_id' => $employee->position_id,
                'position_code' => $employee->position?->code,
                'position_title' => $employee->position?->title,
                'job_title' => $employee->job_title,
                'manager_id' => $employee->manager_id,
                'manager_code' => $employee->manager?->employee_code,
                'manager_name' => $employee->manager?->full_name,
            ];
        }

        return null;
    }

    /**
     * Build a non-PII organizational snapshot for `before_snapshot` / `after_snapshot`.
     *
     * @return array<string, mixed>
     */
    public function snapshotFromEmployee(Employee $employee): array
    {
        $employee->loadMissing(['company', 'department', 'position', 'manager']);

        return [
            'company_id' => $employee->company_id,
            'company_code' => $employee->company?->code,
            'company_name' => $employee->company?->name,
            'department_id' => $employee->department_id,
            'department_code' => $employee->department?->code,
            'department_name' => $employee->department?->name,
            'position_id' => $employee->position_id,
            'position_code' => $employee->position?->code,
            'position_title' => $employee->position?->title,
            'job_title' => $employee->job_title,
            'manager_id' => $employee->manager_id,
            'manager_code' => $employee->manager?->employee_code,
            'manager_name' => $employee->manager?->full_name,
            'effective_date' => $employee->effective_date?->toDateString(),
        ];
    }
}
