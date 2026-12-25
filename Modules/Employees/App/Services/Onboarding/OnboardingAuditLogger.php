<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Onboarding;

use App\Models\User;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\OnboardingStage;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\OnboardingAudit;

final class OnboardingAuditLogger
{
    /**
     * Record an immutable, strictly non-PII audit event.
     *
     * @param  array<string, mixed>  $metadata
     */
    public function record(
        Employee $employee,
        User $actor,
        string $action,
        ?EmployeeStatus $fromStatus,
        ?EmployeeStatus $toStatus,
        ?OnboardingStage $fromStage,
        ?OnboardingStage $toStage,
        ?string $reason = null,
        array $metadata = [],
    ): OnboardingAudit {
        return OnboardingAudit::query()->create([
            'employee_id' => $employee->id,
            'actor_id' => $actor->id,
            'action' => $action,
            'from_status' => $fromStatus?->value,
            'to_status' => $toStatus?->value,
            'from_stage' => $fromStage?->value,
            'to_stage' => $toStage?->value,
            'employee_version' => $employee->version,
            'reason' => $reason,
            'metadata' => $metadata,
            'created_at' => now(),
        ]);
    }
}
