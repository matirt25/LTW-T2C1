<?php

declare(strict_types=1);

namespace Modules\Employees\App\DTOs;

use Modules\Employees\App\Enums\MovementChangeType;

final readonly class ProposeMovementData
{
    public function __construct(
        public string $idempotencyKey,
        public string $employeeId,
        public MovementChangeType $changeType,
        public int $targetCompanyId,
        public int $targetDepartmentId,
        public int $targetPositionId,
        public string $targetJobTitle,
        public ?string $targetManagerId,
        public string $effectiveDate,
        public string $reason,
        public ?string $referenceBasis = null,
        public ?string $parentMovementId = null,
        public ?string $attachmentDocumentId = null,
    ) {}

    /**
     * @param  array<string, mixed>  $validated
     */
    public static function fromArray(array $validated): self
    {
        return new self(
            idempotencyKey: trim((string) $validated['idempotency_key']),
            employeeId: trim((string) $validated['employee_id']),
            changeType: MovementChangeType::from((string) $validated['change_type']),
            targetCompanyId: (int) $validated['target_company_id'],
            targetDepartmentId: (int) $validated['target_department_id'],
            targetPositionId: (int) $validated['target_position_id'],
            targetJobTitle: trim((string) $validated['target_job_title']),
            targetManagerId: isset($validated['target_manager_id']) && trim((string) $validated['target_manager_id']) !== ''
                ? trim((string) $validated['target_manager_id'])
                : null,
            effectiveDate: (string) $validated['effective_date'],
            reason: trim((string) $validated['reason']),
            referenceBasis: isset($validated['reference_basis']) && trim((string) $validated['reference_basis']) !== ''
                ? trim((string) $validated['reference_basis'])
                : null,
            parentMovementId: isset($validated['parent_movement_id']) && trim((string) $validated['parent_movement_id']) !== ''
                ? trim((string) $validated['parent_movement_id'])
                : null,
            attachmentDocumentId: isset($validated['attachment_document_id']) && trim((string) $validated['attachment_document_id']) !== ''
                ? trim((string) $validated['attachment_document_id'])
                : null,
        );
    }

    public function creationHash(): string
    {
        $payload = [
            'employee_id' => $this->employeeId,
            'change_type' => $this->changeType->value,
            'target_company_id' => $this->targetCompanyId,
            'target_department_id' => $this->targetDepartmentId,
            'target_position_id' => $this->targetPositionId,
            'target_job_title' => $this->targetJobTitle,
            'target_manager_id' => $this->targetManagerId,
            'effective_date' => $this->effectiveDate,
            'reason' => $this->reason,
            'reference_basis' => $this->referenceBasis,
            'parent_movement_id' => $this->parentMovementId,
            'attachment_document_id' => $this->attachmentDocumentId,
        ];

        return hash('sha256', json_encode($payload, JSON_THROW_ON_ERROR));
    }
}
