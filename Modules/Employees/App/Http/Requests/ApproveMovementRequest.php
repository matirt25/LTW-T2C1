<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class ApproveMovementRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user() !== null;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return [
            'version' => ['required', 'integer', 'min:1'],
            'decision_reason' => ['nullable', 'string', 'max:1000'],
            'reconciliation_note' => ['nullable', 'string', 'max:1000'],
        ];
    }
}
