<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateDocumentConsentRequest extends FormRequest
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
            'ai_processing_consent' => ['required', 'boolean'],
            'consent_note' => ['nullable', 'string', 'max:500'],
        ];
    }
}
