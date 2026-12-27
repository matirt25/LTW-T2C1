<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Transfer;

use App\Models\User;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Str;
use Modules\Employees\App\Contracts\MovementPlanningHandoffContract;
use Modules\Employees\App\Enums\HandoffStatus;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\IntegrationHandoff;
use Modules\Employees\App\Services\EmployeeHandoff;

/**
 * Reuses `emp_integration_handoffs` to track Planning synchronization for HR-MF-02
 * (contract 2.0.0 envelope) at status `pending` (never fabricates confirmed success
 * when Planning is unconfigured). Raised only when the movement is applied at
 * `effective_date` — never before.
 */
final class PendingMovementPlanningHandoff implements MovementPlanningHandoffContract
{
    private const REQUIREMENT = 'HR-MF-02';

    public function recordMovementHandoffs(EmployeeMovement $movement, Employee $employee, User $actor, string $eventId): array
    {
        $movement->loadMissing(['targetCompany', 'targetDepartment', 'targetPosition']);
        $targets = (array) config('employees_options.movement_handoff_targets', []);
        $handoffs = [];

        foreach ($targets as $target) {
            $targetModule = strtolower((string) ($target['target_module'] ?? 'Planning'));
            $handoffType = (string) ($target['handoff_type'] ?? 'organization_movement_sync');
            $reason = (string) ($target['reason'] ?? 'TODO(G0): Consumer Planning chưa kích hoạt; giữ pending để đối soát.');

            $sourceVersion = (int) $movement->version;
            $idempotencyKey = EmployeeHandoff::idempotencyKey($movement->id, $sourceVersion, $targetModule, $handoffType);

            $existing = IntegrationHandoff::query()->where('idempotency_key', $idempotencyKey)->first();
            if ($existing !== null) {
                $handoffs[] = $existing;
                continue;
            }

            // Strictly non-PII cross-module contract payload (HR-RQ-CORE-02 & Section 7)
            $payload = [
                'employee_id' => $employee->id,
                'source_version' => $sourceVersion,
                'movement_id' => $movement->id,
                'movement_event_id' => $eventId,
                'employee_code' => $employee->employee_code,
                'change_type' => $movement->change_type->value,
                'effective_date' => $movement->effective_date->toDateString(),
                'is_retroactive' => $movement->is_retroactive,
                'company_code' => $movement->targetCompany?->code,
                'department_code' => $movement->targetDepartment?->code,
                'position_code' => $movement->targetPosition?->code,
                'job_title' => $movement->target_job_title,
                'manager_employee_id' => $movement->target_manager_id,
            ];

            $handoffEventId = (string) Str::uuid();

            try {
                $handoffs[] = IntegrationHandoff::query()->create([
                    'event_id' => $handoffEventId,
                    'source_employee_id' => $employee->id,
                    'target_module' => $targetModule,
                    'handoff_type' => $handoffType,
                    'source_version' => $sourceVersion,
                    'idempotency_key' => $idempotencyKey,
                    'status' => HandoffStatus::Pending,
                    'status_reason' => $reason,
                    'payload' => EmployeeHandoff::envelope(
                        eventId: $handoffEventId,
                        target: $targetModule,
                        eventType: $handoffType,
                        occurredAt: EmployeeHandoff::timestamp(),
                        requirement: self::REQUIREMENT,
                        sourceId: (string) $movement->id,
                        payload: $payload,
                    ),
                    'requested_by' => $actor->id,
                ]);
            } catch (UniqueConstraintViolationException) {
                $handoffs[] = IntegrationHandoff::query()->where('idempotency_key', $idempotencyKey)->firstOrFail();
            }
        }

        return $handoffs;
    }
}
