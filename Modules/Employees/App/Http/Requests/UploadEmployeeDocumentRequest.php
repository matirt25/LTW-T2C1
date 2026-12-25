<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Modules\Employees\App\Enums\DocumentType;

class UploadEmployeeDocumentRequest extends FormRequest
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
        $maxKb = (int) config('employees_options.max_document_kb', 5120);
        $mimes = implode(',', (array) config('employees_options.allowed_document_mimes', ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png']));

        return [
            'document_type' => ['required', 'string', Rule::in(DocumentType::values())],
            'file' => ['required', 'file', 'max:'.$maxKb, 'mimes:'.$mimes],
            'ai_processing_consent' => ['nullable', 'boolean'],
            'consent_note' => ['nullable', 'string', 'max:500'],
            'is_sensitive_pii' => ['nullable', 'boolean'],
        ];
    }
}
