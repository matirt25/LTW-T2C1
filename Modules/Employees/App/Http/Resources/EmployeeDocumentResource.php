<?php

declare(strict_types=1);

namespace Modules\Employees\App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Modules\Employees\App\Models\EmployeeDocument;

/**
 * @mixin EmployeeDocument
 */
class EmployeeDocumentResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'document_type' => $this->document_type->value,
            'document_type_label' => $this->document_type->label(),
            'original_filename' => $this->original_filename,
            'mime_type' => $this->mime_type,
            'size_bytes' => $this->size_bytes,
            'sha256_checksum' => $this->sha256_checksum,
            'ai_processing_consent' => $this->ai_processing_consent,
            'ai_eligible' => $this->isEligibleForAiPipeline(),
            'consent_recorded_at' => $this->consent_recorded_at?->toIso8601String(),
            'consent_note' => $this->consent_note,
            'is_sensitive_pii' => $this->is_sensitive_pii,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
