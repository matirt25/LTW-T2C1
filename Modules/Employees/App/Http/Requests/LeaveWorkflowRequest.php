<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Requests;

use Carbon\CarbonImmutable;
use Illuminate\Foundation\Http\FormRequest;

final class LeaveWorkflowRequest extends FormRequest
{
    protected function prepareForValidation(): void
    {
        $this->merge(['key' => $this->header('Idempotency-Key') ?? $this->input('request_id', $this->input('key'))]);
    }

    public function authorize(): bool
    {
        return $this->user()?->can('access Employees') === true;
    }

    public function rules(): array
    {
        if ($this->route('record') !== null) {
            $action = $this->route('action');
            $rules = [
                'key' => ['required', 'uuid'],
                'version' => ['required', 'integer', 'min:1'],
                'reason' => [in_array($action, ['approve','reject','cancel','refund','retain','withdraw'], true)
                    ? 'required' : 'nullable', 'string', 'max:500'],
                'reviewed' => [$action === 'refund' ? 'accepted' : 'nullable'],
            ];
            if ($action === 'submit' && $this->routeIs('modules.employees.leaves.decide')
                && $this->hasAny(['start_date', 'end_date'])) {
                $rules += $this->dateRules();
            }
            return $rules;
        }

        $common = [
            'employee_id' => ['required','uuid'],
            'key' => ['required','uuid'],
            'type_code' => ['required','string','max:64'],
            'request_reason' => ['required','string','max:500'],
        ];
        if ($this->routeIs('modules.employees.leaves.store')) {
            return $common + $this->dateRules() + ['intent' => ['sometimes', 'in:draft,submit']];
        }

        return $common + [
            'timezone' => ['required','timezone'],
            'starts_at' => ['required','string','max:32'],
            'ends_at' => ['required','string','max:32'],
        ];
    }

    private function dateRules(): array
    {
        return [
            'start_date' => ['bail', 'required', 'string', 'date_format:d/m/Y'],
            'end_date' => ['bail', 'nullable', 'string', 'date_format:d/m/Y', 'after_or_equal:start_date'],
        ];
    }

    public function messages(): array
    {
        return [
            'start_date.required' => 'Hãy chọn ngày bắt đầu nghỉ.',
            'start_date.date_format' => 'Ngày bắt đầu phải là ngày hợp lệ theo dạng dd/mm/yyyy.',
            'end_date.date_format' => 'Ngày kết thúc phải là ngày hợp lệ theo dạng dd/mm/yyyy.',
            'end_date.after_or_equal' => 'Ngày kết thúc không được trước ngày bắt đầu.',
        ];
    }

    public function workflowData(): array
    {
        $data = $this->validated();
        if (!isset($data['start_date'])) {
            return $data;
        }

        $zone = config('app.timezone');
        $start = CarbonImmutable::createFromFormat('!d/m/Y', $data['start_date'], $zone);
        $last = CarbonImmutable::createFromFormat('!d/m/Y', $data['end_date'] ?? $data['start_date'], $zone);
        // The form includes the last day. Planning uses an exclusive end.
        unset($data['start_date'], $data['end_date']);
        return $data + [
            'timezone' => $zone,
            'starts_at' => $start->toAtomString(),
            'ends_at' => $last->addDay()->startOfDay()->toAtomString(),
        ];
    }
}
