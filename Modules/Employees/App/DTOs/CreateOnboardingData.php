<?php

declare(strict_types=1);

namespace Modules\Employees\App\DTOs;

final readonly class CreateOnboardingData
{
    /**
     * @param  array<string, mixed>  $pii
     * @param  array<string, bool>  $checklistStatuses  map of checklist code => is_completed
     */
    public function __construct(
        public string $idempotencyKey,
        public string $employeeCode,
        public string $fullName,
        public string $workEmail,
        public ?string $workPhone,
        public int $companyId,
        public int $departmentId,
        public int $positionId,
        public string $jobTitle,
        public ?string $managerId,
        public ?int $userId,
        public string $startDate,
        public string $effectiveDate,
        public ?string $parentEmployeeId = null,
        public array $pii = [],
        public array $checklistStatuses = [],
    ) {}

    /**
     * @param  array<string, mixed>  $validated
     */
    public static function fromArray(array $validated): self
    {
        $checklist = [];
        foreach (($validated['checklist'] ?? []) as $code => $done) {
            if (is_string($code)) {
                $checklist[strtoupper(trim($code))] = (bool) $done;
            }
        }

        return new self(
            idempotencyKey: trim((string) $validated['idempotency_key']),
            employeeCode: strtoupper(trim((string) $validated['employee_code'])),
            fullName: trim((string) $validated['full_name']),
            workEmail: mb_strtolower(trim((string) $validated['work_email'])),
            workPhone: isset($validated['work_phone']) && trim((string) $validated['work_phone']) !== ''
                ? trim((string) $validated['work_phone'])
                : null,
            companyId: (int) $validated['company_id'],
            departmentId: (int) $validated['department_id'],
            positionId: (int) $validated['position_id'],
            jobTitle: trim((string) $validated['job_title']),
            managerId: isset($validated['manager_id']) && trim((string) $validated['manager_id']) !== ''
                ? trim((string) $validated['manager_id'])
                : null,
            userId: isset($validated['user_id']) && $validated['user_id'] !== '' && $validated['user_id'] !== null
                ? (int) $validated['user_id']
                : null,
            startDate: (string) $validated['start_date'],
            effectiveDate: (string) ($validated['effective_date'] ?? $validated['start_date']),
            parentEmployeeId: isset($validated['parent_employee_id']) && trim((string) $validated['parent_employee_id']) !== ''
                ? trim((string) $validated['parent_employee_id'])
                : null,
            pii: is_array($validated['pii'] ?? null) ? $validated['pii'] : [],
            checklistStatuses: $checklist,
        );
    }

    /**
     * Deterministic canonical signature for idempotency replay check (excludes raw secrets).
     */
    public function creationHash(): string
    {
        $canonicalChecklist = $this->checklistStatuses;
        ksort($canonicalChecklist);

        $canonicalPii = $this->pii;
        ksort($canonicalPii);

        $payload = [
            'employee_code' => $this->employeeCode,
            'full_name' => $this->fullName,
            'work_email' => $this->workEmail,
            'work_phone' => $this->workPhone,
            'company_id' => $this->companyId,
            'department_id' => $this->departmentId,
            'position_id' => $this->positionId,
            'job_title' => $this->jobTitle,
            'manager_id' => $this->managerId,
            'user_id' => $this->userId,
            'start_date' => $this->startDate,
            'effective_date' => $this->effectiveDate,
            'parent_employee_id' => $this->parentEmployeeId,
            'checklist' => $canonicalChecklist,
            'pii_hash' => hash('sha256', json_encode($canonicalPii, JSON_THROW_ON_ERROR)),
        ];

        return hash('sha256', json_encode($payload, JSON_THROW_ON_ERROR));
    }
}
