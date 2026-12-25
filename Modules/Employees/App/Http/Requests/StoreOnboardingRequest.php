<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreOnboardingRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null
            && $this->user()->can((string) config('employees_options.permissions.onboarding_create'));
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'idempotency_key' => ['required', 'string', 'min:8', 'max:100'],
            'employee_code' => ['required', 'string', 'max:40', 'regex:/^[A-Za-z0-9._-]+$/'],
            'full_name' => ['required', 'string', 'max:160'],
            'work_email' => ['required', 'email:rfc', 'max:160'],
            'work_phone' => ['nullable', 'string', 'max:40'],
            'company_id' => ['required', 'integer', 'min:1'],
            'department_id' => ['required', 'integer', 'min:1'],
            'position_id' => ['required', 'integer', 'min:1'],
            'job_title' => ['required', 'string', 'max:160'],
            'manager_id' => ['nullable', 'uuid'],
            'user_id' => ['nullable', 'integer', 'exists:users,id'],
            'parent_employee_id' => ['nullable', 'uuid'],
            'start_date' => ['required', 'date'],
            'effective_date' => ['nullable', 'date', 'after_or_equal:start_date'],
            'checklist' => ['nullable', 'array'],
            'checklist.*' => ['boolean'],
            'pii' => ['nullable', 'array'],
            'pii.national_id_number' => ['nullable', 'string', 'max:64'],
            'pii.tax_code' => ['nullable', 'string', 'max:64'],
            'pii.personal_email' => ['nullable', 'email:rfc', 'max:160'],
            'pii.personal_phone' => ['nullable', 'string', 'max:40'],
            'pii.home_address' => ['nullable', 'string', 'max:500'],
            'pii.date_of_birth' => ['nullable', 'date', 'before:today'],
            'pii.emergency_contact_name' => ['nullable', 'string', 'max:120'],
            'pii.emergency_contact_phone' => ['nullable', 'string', 'max:40'],
        ];
    }
}
