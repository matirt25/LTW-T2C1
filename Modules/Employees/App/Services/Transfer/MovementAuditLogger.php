<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Transfer;

use App\Models\User;
use Modules\Employees\App\Enums\MovementStatus;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\MovementAudit;

final class MovementAuditLogger
{
    /**
     * @param  array<string, mixed>|null  $beforeSummary
     * @param  array<string, mixed>|null  $afterSummary
     */
    public function record(
        EmployeeMovement $movement,
        User $actor,
        string $action,
        ?MovementStatus $fromStatus,
        ?MovementStatus $toStatus,
        ?string $reason = null,
        ?array $beforeSummary = null,
        ?array $afterSummary = null,
    ): MovementAudit {
        return MovementAudit::query()->create([
            'movement_id' => $movement->id,
            'employee_id' => $movement->employee_id,
            'actor_id' => $actor->id,
            'action' => $action,
            'from_status' => $fromStatus?->value,
            'to_status' => $toStatus?->value,
            'movement_version' => $movement->version,
            'reason' => $reason,
            'before_summary' => $beforeSummary,
            'after_summary' => $afterSummary,
            'created_at' => now(),
        ]);
    }
}
