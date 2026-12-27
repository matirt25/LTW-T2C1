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

final class PendingAccessProvisioningHandoff implements AccessProvisioningHandoffContract
{
    public function recordActivationHandoffs(Employee $employee, User $actor, string $eventId): array
    {
        $employee->loadMissing(['company', 'department', 'position']);
        $targets = (array) config('employees_options.activation_handoff_targets', []);
        $handoffs = [];

        foreach ($targets as $target) {
            $targetModule = (string) ($target['target_module'] ?? 'IdentityAccess');
            $handoffType = (string) ($target['handoff_type'] ?? 'account_access_provisioning');
            $reason = (string) ($target['reason'] ?? 'TODO(G0): Downstream consumer chưa sẵn sàng; giữ pending.');

            $idempotencyKey = sprintf(
                'onboarding-activate:%s:%s:%s:v%d',
                $targetModule,
                $handoffType,
                $employee->id,
                $employee->version
            );

            $existing = IntegrationHandoff::query()
                ->where('idempotency_key', $idempotencyKey)
                ->first();

            if ($existing !== null) {
                $handoffs[] = $existing;
                continue;
            }

            // Strictly non-PII cross-module contract payload (HR-RQ-CORE-01 & Section 7)
            $payload = [
                'activation_event_id' => $eventId,
                'source_employee_id' => $employee->id,
                'employee_code' => $employee->employee_code,
                'data_version' => $employee->version,
                'company_code' => $employee->company?->code,
                'department_code' => $employee->department?->code,
                'position_code' => $employee->position?->code,
                'job_title' => $employee->job_title,
                'manager_employee_id' => $employee->manager_id,
                'start_date' => $employee->start_date?->toDateString(),
                'effective_date' => $employee->effective_date?->toDateString(),
                'status' => $employee->status->value,
            ];

            try {
                $handoffs[] = IntegrationHandoff::query()->create([
                    'event_id' => (string) Str::uuid(),
                    'source_employee_id' => $employee->id,
                    'target_module' => $targetModule,
                    'handoff_type' => $handoffType,
                    'source_version' => $employee->version,
                    'idempotency_key' => $idempotencyKey,
                    'status' => HandoffStatus::Pending,
                    'status_reason' => $reason,
                    'payload' => $payload,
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
