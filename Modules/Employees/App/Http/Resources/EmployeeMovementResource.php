<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\MovementAudit;

/**
 * @mixin EmployeeMovement
 */
class EmployeeMovementResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'employee_id' => $this->employee_id,
            'parent_movement_id' => $this->parent_movement_id,
            'change_type' => $this->change_type->value,
            'change_type_label' => $this->change_type->label(),
            'status' => $this->status->value,
            'status_label' => $this->status->label(),
            'effective_date' => $this->effective_date?->toDateString(),
            'is_retroactive' => $this->is_retroactive,
            'retroactive_reconciled' => $this->retroactive_reconciled,
            'retroactive_reconciliation_note' => $this->retroactive_reconciliation_note,
            'reason' => $this->reason,
            'reference_basis' => $this->reference_basis,
            'decision_reason' => $this->decision_reason,
            'version' => $this->version,
            'before_snapshot' => $this->before_snapshot,
            'after_snapshot' => $this->after_snapshot,
            'employee' => $this->whenLoaded('employee', fn () => [
                'id' => $this->employee->id,
                'employee_code' => $this->employee->employee_code,
                'full_name' => $this->employee->full_name,
            ]),
            'audits' => $this->whenLoaded('audits', fn () => $this->audits->map(
                static fn (MovementAudit $audit): array => [
                    'id' => $audit->id,
                    'actor_id' => $audit->actor_id,
                    'action' => $audit->action,
                    'from_status' => $audit->from_status,
                    'to_status' => $audit->to_status,
                    'movement_version' => $audit->movement_version,
                    'reason' => $audit->reason,
                    'created_at' => $audit->created_at?->toIso8601String(),
                ]
            )->all()),
            'approved_at' => $this->approved_at?->toIso8601String(),
            'applied_at' => $this->applied_at?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
