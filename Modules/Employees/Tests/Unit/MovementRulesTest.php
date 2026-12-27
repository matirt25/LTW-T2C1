<?php

declare(strict_types=1);

namespace Modules\Employees\Tests\Unit;

use Modules\Employees\App\DTOs\ProposeMovementData;
use Modules\Employees\App\Enums\MovementChangeType;
use Modules\Employees\App\Enums\MovementStatus;

/**
 * Unit specifications for HR-FR-02 / HR-MF-02.
 */
final class MovementRulesTest
{
    public function test_movement_status_transitions(): bool
    {
        return MovementStatus::Proposed->canTransitionTo(MovementStatus::Approved)
            && MovementStatus::Proposed->canTransitionTo(MovementStatus::Rejected)
            && MovementStatus::Approved->canTransitionTo(MovementStatus::Applied)
            && ! MovementStatus::Applied->canTransitionTo(MovementStatus::Rejected)
            && ! MovementStatus::Rejected->canTransitionTo(MovementStatus::Approved);
    }

    public function test_propose_creation_hash_is_deterministic(): bool
    {
        $a = ProposeMovementData::fromArray([
            'idempotency_key' => 'k-mov-1',
            'employee_id' => '11111111-1111-4111-8111-111111111111',
            'change_type' => MovementChangeType::DepartmentTransfer->value,
            'target_company_id' => 1,
            'target_department_id' => 2,
            'target_position_id' => 3,
            'target_job_title' => 'Product Manager',
            'effective_date' => '2026-12-30',
            'reason' => 'Chuyen sang phong San pham',
        ]);

        $b = ProposeMovementData::fromArray([
            'idempotency_key' => 'k-mov-1',
            'employee_id' => '11111111-1111-4111-8111-111111111111',
            'change_type' => MovementChangeType::DepartmentTransfer->value,
            'target_company_id' => 1,
            'target_department_id' => 2,
            'target_position_id' => 3,
            'target_job_title' => '  Product Manager ',
            'effective_date' => '2026-12-30',
            'reason' => 'Chuyen sang phong San pham',
        ]);

        return hash_equals($a->creationHash(), $b->creationHash());
    }
}
