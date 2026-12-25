<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Onboarding;

use App\Models\User;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Modules\Employees\App\Enums\DocumentType;
use Modules\Employees\App\Exceptions\OnboardingValidationException;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeDocument;
use Symfony\Component\HttpFoundation\StreamedResponse;
use Throwable;

final class EmployeeDocumentService
{
    public function __construct(
        private readonly OnboardingAuditLogger $auditLogger,
    ) {}

    public function upload(
        User $actor,
        Employee $employee,
        UploadedFile $file,
        DocumentType $documentType,
        bool $aiProcessingConsent = false,
        ?string $consentNote = null,
        bool $isSensitivePii = true,
    ): EmployeeDocument {
        Gate::forUser($actor)->authorize('uploadDocument', $employee);

        $disk = (string) config('employees_options.document_disk', 'local');
        $baseDir = trim((string) config('employees_options.document_directory', 'employees/private'), '/');
        $extension = strtolower($file->getClientOriginalExtension() ?: 'bin');
        $storedName = Str::uuid().'.'.$extension;
        $relativeDir = $baseDir.'/'.$employee->id;

        $realPath = $file->getRealPath();
        $checksum = $realPath !== false ? hash_file('sha256', $realPath) : hash('sha256', (string) $file->getContent());
        $storedPath = $file->storeAs($relativeDir, $storedName, ['disk' => $disk]);

        if ($storedPath === false) {
            abort(500, 'Không thể lưu tệp hồ sơ vào vùng lưu trữ riêng.');
        }

        // Only resumes can carry AI extraction consent; default is always false.
        $effectiveConsent = $documentType === DocumentType::Resume && $aiProcessingConsent;

        try {
            return DB::transaction(function () use (
                $actor,
                $employee,
                $file,
                $documentType,
                $disk,
                $storedPath,
                $checksum,
                $effectiveConsent,
                $consentNote,
                $isSensitivePii,
            ): EmployeeDocument {
                $document = EmployeeDocument::query()->create([
                    'employee_id' => $employee->id,
                    'document_type' => $documentType,
                    'original_filename' => Str::limit($file->getClientOriginalName(), 255, ''),
                    'storage_disk' => $disk,
                    'storage_path' => $storedPath,
                    'mime_type' => (string) ($file->getClientMimeType() ?: 'application/octet-stream'),
                    'size_bytes' => (int) $file->getSize(),
                    'sha256_checksum' => $checksum,
                    'ai_processing_consent' => $effectiveConsent,
                    'consent_recorded_at' => $effectiveConsent ? now() : null,
                    'consent_recorded_by' => $effectiveConsent ? $actor->id : null,
                    'consent_note' => $this->normalizeNote($consentNote),
                    'is_sensitive_pii' => $isSensitivePii,
                    'uploaded_by' => $actor->id,
                ]);

                $this->auditLogger->record(
                    employee: $employee,
                    actor: $actor,
                    action: 'onboarding.document_uploaded',
                    fromStatus: $employee->status,
                    toStatus: $employee->status,
                    fromStage: $employee->onboarding_stage,
                    toStage: $employee->onboarding_stage,
                    metadata: [
                        'document_id' => $document->id,
                        'document_type' => $documentType->value,
                        'ai_processing_consent' => $effectiveConsent,
                        'ai_eligible' => $document->isEligibleForAiPipeline(),
                        'sha256' => $checksum,
                    ],
                );

                return $document;
            });
        } catch (Throwable $e) {
            Storage::disk($disk)->delete($storedPath);
            throw $e;
        }
    }

    public function updateConsent(
        User $actor,
        Employee $employee,
        EmployeeDocument $document,
        bool $aiProcessingConsent,
        ?string $consentNote = null,
    ): EmployeeDocument {
        Gate::forUser($actor)->authorize('updateDocumentConsent', $employee);

        if ($document->employee_id !== $employee->id) {
            abort(404);
        }

        if ($document->document_type !== DocumentType::Resume && $aiProcessingConsent) {
            throw OnboardingValidationException::withMessages([
                'ai_processing_consent' => ['Chỉ tài liệu loại Resume mới áp dụng consent trích xuất kỹ năng AI.'],
            ]);
        }

        return DB::transaction(function () use ($actor, $employee, $document, $aiProcessingConsent, $consentNote): EmployeeDocument {
            $lockedDoc = EmployeeDocument::query()->whereKey($document->id)->lockForUpdate()->firstOrFail();
            $previousConsent = $lockedDoc->ai_processing_consent;

            $lockedDoc->fill([
                'ai_processing_consent' => $aiProcessingConsent,
                'consent_recorded_at' => $aiProcessingConsent ? now() : null,
                'consent_recorded_by' => $actor->id,
                'consent_note' => $this->normalizeNote($consentNote),
            ])->save();

            $this->auditLogger->record(
                employee: $employee,
                actor: $actor,
                action: $aiProcessingConsent ? 'onboarding.consent_granted' : 'onboarding.consent_revoked',
                fromStatus: $employee->status,
                toStatus: $employee->status,
                fromStage: $employee->onboarding_stage,
                toStage: $employee->onboarding_stage,
                reason: $this->normalizeNote($consentNote),
                metadata: [
                    'document_id' => $lockedDoc->id,
                    'previous_consent' => $previousConsent,
                    'new_consent' => $aiProcessingConsent,
                ],
            );

            return $lockedDoc->fresh();
        });
    }

    public function download(User $actor, Employee $employee, EmployeeDocument $document): StreamedResponse
    {
        Gate::forUser($actor)->authorize('downloadDocument', [$employee, $document]);
        abort_unless(Storage::disk($document->storage_disk)->exists($document->storage_path), 404);

        return Storage::disk($document->storage_disk)->download(
            $document->storage_path,
            $document->original_filename,
            ['X-Content-Type-Options' => 'nosniff']
        );
    }

    private function normalizeNote(?string $note): ?string
    {
        if ($note === null) {
            return null;
        }

        $trimmed = trim($note);

        return $trimmed !== '' ? $trimmed : null;
    }
}
