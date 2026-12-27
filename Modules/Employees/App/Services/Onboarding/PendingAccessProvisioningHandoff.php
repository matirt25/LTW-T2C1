<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Onboarding;

use App\Models\User;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Str;
use Modules\Employees\App\Contracts\AccessProvisioningHandoffContract;
use Modules\Employees\App\Enums\HandoffStatus;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\IntegrationHandoff;
use Modules\Employees\App\Services\EmployeeHandoff;

/**
 * HR-MF-01: activation handoffs (contract 2.0.0 envelope).
 * Only raised at activation (start_date reached) — never at early approval.
 */
final class PendingAccessProvisioningHandoff implements AccessProvisioningHandoffContract
{
    private const REQUIREMENT = 'HR-MF-01';

    public function recordActivationHandoffs(Employee $employee, User $actor, string $eventId): array
    {
        $employee->loadMissing(['company', 'department', 'position']);
        $targets = (array) config('employees_options.activation_handoff_targets', []);
        $handoffs = [];

        foreach ($targets as $target) {
            $targetModule = strtolower((string) ($target['target_module'] ?? 'IdentityAccess'));
            $handoffType = (string) ($target['handoff_type'] ?? 'account_access_provisioning');
            $reason = (string) ($target['reason'] ?? 'TODO(G0): Downstream consumer chưa sẵn sàng; giữ pending.');

            $sourceVersion = (int) $employee->version;
            $idempotencyKey = EmployeeHandoff::idempotencyKey($employee->id, $sourceVersion, $targetModule, $handoffType);

            $existing = IntegrationHandoff::query()
                ->where('idempotency_key', $idempotencyKey)
                ->first();

            if ($existing !== null) {
                $handoffs[] = $existing;
                continue;
            }

            // Strictly non-PII cross-module contract payload (HR-RQ-CORE-01 & Section 7)
            $payload = [
                'employee_id' => $employee->id,
                'source_version' => $sourceVersion,
                'activation_event_id' => $eventId,
                'employee_code' => $employee->employee_code,
                'company_code' => $employee->company?->code,
                'department_code' => $employee->department?->code,
                'position_code' => $employee->position?->code,
                'job_title' => $employee->job_title,
                'manager_employee_id' => $employee->manager_id,
                'start_date' => $employee->start_date?->toDateString(),
                'effective_date' => $employee->effective_date?->toDateString(),
                'status' => $employee->status->value,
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
                        sourceId: (string) $employee->id,
                        payload: $payload,
                    ),
                    'requested_by' => $actor->id,
                ]);
            } catch (UniqueConstraintViolationException) {
                $winner = IntegrationHandoff::query()
                    ->where('idempotency_key', $idempotencyKey)
                    ->firstOrFail();
                $handoffs[] = $winner;
            }
        }

        return $handoffs;
    }
}
