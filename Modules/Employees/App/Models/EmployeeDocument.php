<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\Employees\App\Enums\DocumentType;

class EmployeeDocument extends Model
{
    use HasUuids;

    protected $table = 'emp_employee_documents';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'employee_id',
        'document_type',
        'original_filename',
        'storage_disk',
        'storage_path',
        'mime_type',
        'size_bytes',
        'sha256_checksum',
        'ai_processing_consent',
        'consent_recorded_at',
        'consent_recorded_by',
        'consent_note',
        'is_sensitive_pii',
        'uploaded_by',
    ];

    protected $hidden = ['storage_disk', 'storage_path'];

    protected function casts(): array
    {
        return [
            'document_type' => DocumentType::class,
            'size_bytes' => 'integer',
            'ai_processing_consent' => 'boolean',
            'consent_recorded_at' => 'datetime',
            'is_sensitive_pii' => 'boolean',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id');
    }

    public function uploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }

    public function consentRecorder(): BelongsTo
    {
        return $this->belongsTo(User::class, 'consent_recorded_by');
    }

    /**
     * HR-RQ-CORE-01 / HR-AI-01 guardrail:
     * Resume without explicit recorded consent is NEVER eligible for AI skill extraction.
     */
    public function isEligibleForAiPipeline(): bool
    {
        return $this->document_type === DocumentType::Resume
            && $this->ai_processing_consent === true
            && $this->consent_recorded_at !== null;
    }

    public function scopeAiEligibleResumes(Builder $query): Builder
    {
        return $query
            ->where('document_type', DocumentType::Resume->value)
            ->where('ai_processing_consent', true)
            ->whereNotNull('consent_recorded_at');
    }
}
