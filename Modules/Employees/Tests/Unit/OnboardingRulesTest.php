<?php

declare(strict_types=1);

namespace Modules\Employees\Tests\Unit;

use Modules\Employees\App\DTOs\CreateOnboardingData;
use Modules\Employees\App\Enums\DocumentType;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Models\EmployeeDocument;

/**
 * Unit rule specifications for HR-FR-01 / HR-MF-01.
 * Note: ERP.Core Docker image installs --no-dev; execute live assertions via
 * `php Modules/Employees/Tests/verify_onboarding.php`.
 */
final class OnboardingRulesTest
{
    public function test_employee_status_transitions(): bool
    {
        return EmployeeStatus::PendingOnboarding->canTransitionTo(EmployeeStatus::Active)
            && ! EmployeeStatus::PendingOnboarding->canTransitionTo(EmployeeStatus::Offboarded)
            && ! EmployeeStatus::Offboarded->canTransitionTo(EmployeeStatus::Active);
    }

    public function test_creation_hash_is_deterministic_across_key_order(): bool
    {
        $a = CreateOnboardingData::fromArray([
            'idempotency_key' => 'k1',
            'employee_code' => 'emp-01',
            'full_name' => 'Nguyen Van A',
            'work_email' => 'a@example.com',
            'company_id' => 1,
            'department_id' => 1,
            'position_id' => 1,
            'job_title' => 'Dev',
            'start_date' => '2027-01-01',
            'checklist' => ['B' => true, 'A' => false],
        ]);

        $b = CreateOnboardingData::fromArray([
            'idempotency_key' => 'k1',
            'employee_code' => 'EMP-01',
            'full_name' => 'Nguyen Van A',
            'work_email' => 'A@EXAMPLE.COM',
            'company_id' => 1,
            'department_id' => 1,
            'position_id' => 1,
            'job_title' => 'Dev',
            'start_date' => '2027-01-01',
            'checklist' => ['A' => false, 'B' => true],
        ]);

        return hash_equals($a->creationHash(), $b->creationHash());
    }

    public function test_resume_requires_explicit_consent_for_ai_pipeline(): bool
    {
        $withoutConsent = new EmployeeDocument([
            'document_type' => DocumentType::Resume,
            'ai_processing_consent' => false,
            'consent_recorded_at' => null,
        ]);

        $withConsent = new EmployeeDocument([
            'document_type' => DocumentType::Resume,
            'ai_processing_consent' => true,
            'consent_recorded_at' => now(),
        ]);

        return ! $withoutConsent->isEligibleForAiPipeline() && $withConsent->isEligibleForAiPipeline();
    }
}
