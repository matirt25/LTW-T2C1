<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\Employees\App\Enums\MovementChangeType;

class ProposeMovementRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null
            && $this->user()->can((string) config('employees_options.permissions.movements_create'));
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'idempotency_key' => ['required', 'string', 'min:8', 'max:100'],
            'employee_id' => ['required', 'uuid'],
            'change_type' => ['required', 'string', Rule::in(MovementChangeType::values())],
            'target_company_id' => ['required', 'integer', 'min:1'],
            'target_department_id' => ['required', 'integer', 'min:1'],
            'target_position_id' => ['required', 'integer', 'min:1'],
            'target_job_title' => ['required', 'string', 'max:160'],
            'target_manager_id' => ['nullable', 'uuid'],
            'effective_date' => ['required', 'date'],
            'reason' => ['required', 'string', 'min:5', 'max:1000'],
            'reference_basis' => ['nullable', 'string', 'max:500'],
            'parent_movement_id' => ['nullable', 'uuid'],
            'attachment_document_id' => ['nullable', 'uuid'],
        ];
    }
}
