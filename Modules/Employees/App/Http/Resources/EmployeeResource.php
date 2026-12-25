<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\IntegrationHandoff;
use Modules\Employees\App\Models\OnboardingAudit;
use Modules\Employees\App\Models\OnboardingChecklistItem;

/**
 * @mixin Employee
 */
class EmployeeResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $user = $request->user();
        $canViewPii = $user !== null && $user->can('viewPii', $this->resource);

        $data = [
            'id' => $this->id,
            'employee_code' => $this->employee_code,
            'full_name' => $this->full_name,
            'work_email' => $this->work_email,
            'work_phone' => $this->work_phone,
            'job_title' => $this->job_title,
            'start_date' => $this->start_date?->toDateString(),
            'effective_date' => $this->effective_date?->toDateString(),
            'status' => $this->status->value,
            'status_label' => $this->status->label(),
            'onboarding_stage' => $this->onboarding_stage->value,
            'onboarding_stage_label' => $this->onboarding_stage->label(),
            'rejection_reason' => $this->rejection_reason,
            'version' => $this->version,
            'company' => $this->whenLoaded('company', fn () => [
                'id' => $this->company->id,
                'code' => $this->company->code,
                'name' => $this->company->name,
            ]),
            'department' => $this->whenLoaded('department', fn () => [
                'id' => $this->department->id,
                'code' => $this->department->code,
                'name' => $this->department->name,
            ]),
            'position' => $this->whenLoaded('position', fn () => [
                'id' => $this->position->id,
                'code' => $this->position->code,
                'title' => $this->position->title,
            ]),
            'manager' => $this->whenLoaded('manager', fn () => $this->manager ? [
                'id' => $this->manager->id,
                'employee_code' => $this->manager->employee_code,
                'full_name' => $this->manager->full_name,
            ] : null),
            'checklist' => $this->whenLoaded('checklistItems', fn () => $this->checklistItems->map(
                static fn (OnboardingChecklistItem $item): array => [
                    'code' => $item->code,
                    'label' => $item->label,
                    'is_required' => $item->is_required,
                    'is_completed' => $item->is_completed,
                    'completed_at' => $item->completed_at?->toIso8601String(),
                ]
            )->all()),
            'documents' => EmployeeDocumentResource::collection($this->whenLoaded('documents')),
            'handoffs' => $this->whenLoaded('handoffs', fn () => $this->handoffs->map(
                static fn (IntegrationHandoff $handoff): array => [
                    'id' => $handoff->id,
                    'event_id' => $handoff->event_id,
                    'target_module' => $handoff->target_module,
                    'handoff_type' => $handoff->handoff_type,
                    'source_version' => $handoff->source_version,
                    'status' => $handoff->status->value,
                    'status_reason' => $handoff->status_reason,
                ]
            )->all()),
            'audits' => $this->whenLoaded('audits', fn () => $this->audits->map(
                static fn (OnboardingAudit $audit): array => [
                    'id' => $audit->id,
                    'actor_id' => $audit->actor_id,
                    'action' => $audit->action,
                    'from_status' => $audit->from_status,
                    'to_status' => $audit->to_status,
                    'from_stage' => $audit->from_stage,
                    'to_stage' => $audit->to_stage,
                    'employee_version' => $audit->employee_version,
                    'reason' => $audit->reason,
                    'created_at' => $audit->created_at?->toIso8601String(),
                ]
            )->all()),
            'submitted_at' => $this->submitted_at?->toIso8601String(),
            'approved_at' => $this->approved_at?->toIso8601String(),
            'activated_at' => $this->activated_at?->toIso8601String(),
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];

        // Strictly gate PII at serializer boundary — never leaked to managers/others without employees.pii.view.
        if ($canViewPii && $this->relationLoaded('pii') && $this->pii !== null) {
            $data['pii'] = [
                'national_id_number' => $this->pii->national_id_number,
                'tax_code' => $this->pii->tax_code,
                'personal_email' => $this->pii->personal_email,
                'personal_phone' => $this->pii->personal_phone,
                'home_address' => $this->pii->home_address,
                'date_of_birth' => $this->pii->date_of_birth?->toDateString(),
                'emergency_contact_name' => $this->pii->emergency_contact_name,
                'emergency_contact_phone' => $this->pii->emergency_contact_phone,
            ];
        }

        return $data;
    }
}
