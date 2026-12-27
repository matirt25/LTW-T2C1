<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Requests;

use Carbon\CarbonImmutable;
use Illuminate\Foundation\Http\FormRequest;

final class ContractWorkflowRequest extends FormRequest
{
    /**
     * API.md §1: the anti-duplication key comes from the `Idempotency-Key` header
     * or a client supplied `request_id` (UUID). Body `key` / `idempotency_key` are rejected (422).
     */
    protected function prepareForValidation(): void
    {
        $header = $this->header('Idempotency-Key');
        if (is_string($header) && trim($header) !== '') {
            $this->merge(['request_id' => trim($header)]);
        }
        $this->merge(['request_key' => $this->input('request_id')]);
    }

    public function authorize(): bool
    {
        return $this->user()?->can('access Employees') === true;
    }

    public function rules(): array
    {
        if ($this->route('record') !== null) {
            $action = $this->route('action');
            return [
                'request_key' => ['required', 'uuid'],
                'key' => ['prohibited'],
                'idempotency_key' => ['prohibited'],
                'version' => ['required', 'integer', 'min:1'],
                'reason' => [in_array($action, ['approve','reject','withdraw'], true)
                    ? 'required' : 'nullable', 'string', 'max:500'],
                'document' => [$action === 'sign' ? 'required' : 'prohibited', 'file', 'mimes:pdf', 'max:4096'],
                'verified' => [$action === 'sign' ? 'accepted' : 'nullable'],
                'signatures' => [$action === 'sign' ? 'required' : 'nullable', 'string', 'max:240'],
            ];
        }

        $format = $this->routeIs('modules.employees.contracts.store') ? 'd/m/Y' : 'Y-m-d';
        return [
            'employee_id' => ['required','uuid'],
            'request_key' => ['required','uuid'],
            'key' => ['prohibited'],
            'idempotency_key' => ['prohibited'],
            'template_ref' => ['required','string','max:100'],
            'valid_from' => ['bail', 'required', 'string', 'date_format:'.$format],
            'valid_to' => ['bail', 'nullable', 'string', 'date_format:'.$format, 'after_or_equal:valid_from'],
            'previous_version_id' => ['nullable','uuid'],
            'terms' => ['nullable','string','max:8000'],
        ];
    }

    public function messages(): array
    {
        if (!$this->routeIs('modules.employees.contracts.store')) {
            return [];
        }
        return [
            'valid_from.required' => 'Hãy chọn ngày bắt đầu hợp đồng.',
            'valid_from.date_format' => 'Ngày bắt đầu phải là ngày hợp lệ theo dạng dd/mm/yyyy.',
            'valid_to.date_format' => 'Ngày kết thúc phải là ngày hợp lệ theo dạng dd/mm/yyyy.',
            'valid_to.after_or_equal' => 'Ngày kết thúc không được trước ngày bắt đầu hợp đồng.',
        ];
    }

    public function workflowData(): array
    {
        $data = $this->validated();
        // Internal workflows key their idempotency rows as `key`.
        $data['key'] = (string) $data['request_key'];
        unset($data['request_key']);
        if ($this->routeIs('modules.employees.contracts.store')) {
            foreach (['valid_from', 'valid_to'] as $field) {
                if (isset($data[$field])) {
                    $data[$field] = CarbonImmutable::createFromFormat('!d/m/Y', $data[$field])->toDateString();
                }
            }
        }
        return $data;
    }
}
