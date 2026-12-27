<?php

declare(strict_types=1);

namespace Modules\Employees\App\DTOs;

final readonly class UpdateOnboardingData
{
    /**
     * @param  array<string, mixed>|null  $pii
     * @param  array<string, bool>|null  $checklistStatuses
     */
    public function __construct(
        public int $expectedVersion,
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
        public ?string $adjustmentReason = null,
        public ?array $pii = null,
        public ?array $checklistStatuses = null,
    ) {}

    /**
     * @param  array<string, mixed>  $validated
     */
    public static function fromArray(array $validated): self
    {
        $checklist = null;
        if (array_key_exists('checklist', $validated) && is_array($validated['checklist'])) {
            $checklist = [];
            foreach ($validated['checklist'] as $code => $done) {
                if (is_string($code)) {
                    $checklist[strtoupper(trim($code))] = (bool) $done;
                }
            }
        }

        return new self(
            expectedVersion: (int) $validated['version'],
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
            adjustmentReason: isset($validated['reason']) && trim((string) $validated['reason']) !== ''
                ? trim((string) $validated['reason'])
                : null,
            pii: array_key_exists('pii', $validated) && is_array($validated['pii']) ? $validated['pii'] : null,
            checklistStatuses: $checklist,
        );
    }
}
