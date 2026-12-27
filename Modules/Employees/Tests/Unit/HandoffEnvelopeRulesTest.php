<?php

declare(strict_types=1);

namespace Modules\Employees\Tests\Unit;

use Modules\Employees\App\Services\EmployeeHandoff;

/**
 * Unit rules for the shared 2.0.0 handoff envelope (CONTRACT.md §2.1 and §2.2) for HR-FR-01…HR-FR-04.
 * Pure value assertions — no database, no HTTP.
 */
final class HandoffEnvelopeRulesTest
{
    public function test_envelope_carries_the_shared_2_0_0_fields(): bool
    {
        $envelope = EmployeeHandoff::envelope(
            eventId: '0f1d6a4e-2b7c-4f1a-9c3d-5b8e7a6f1d20',
            target: 'Planning',
            eventType: 'employee.availability.changed',
            occurredAt: EmployeeHandoff::timestamp('2026-12-25T03:20:00Z'),
            requirement: 'HR-MF-04',
            sourceId: '6d2b8c1e-9a44-4b7e-8f10-3c5d7e9a1b02',
            payload: [
                'employee_id' => '1c9e5f73-8b2a-4d61-9f04-7a2b6c8d9e11',
                'source_version' => 3,
            ],
        );

        return $envelope['contract_version'] === '2.0.0'
            && $envelope['source'] === 'employees'
            && $envelope['target'] === 'planning'
            && $envelope['event_type'] === 'employee.availability.changed'
            && $envelope['occurred_at'] === '2026-12-25T03:20:00Z'
            && $envelope['requirement'] === 'HR-MF-04'
            && $envelope['source_id'] === '6d2b8c1e-9a44-4b7e-8f10-3c5d7e9a1b02'
            && $envelope['payload']['employee_id'] === '1c9e5f73-8b2a-4d61-9f04-7a2b6c8d9e11'
            && $envelope['payload']['source_version'] === 3;
    }

    public function test_idempotency_key_depends_only_on_source_version_target_and_event_type(): bool
    {
        $base = EmployeeHandoff::idempotencyKey('record-1', 3, 'Planning', 'employee.availability.changed');

        return $base === EmployeeHandoff::idempotencyKey('record-1', 3, 'planning', 'employee.availability.changed')
            && $base !== EmployeeHandoff::idempotencyKey('record-1', 4, 'Planning', 'employee.availability.changed')
            && $base !== EmployeeHandoff::idempotencyKey('record-1', 3, 'Documents', 'employee.availability.changed')
            && $base !== EmployeeHandoff::idempotencyKey('record-1', 3, 'Planning', 'employee.contract.sign')
            && $base !== EmployeeHandoff::idempotencyKey('record-2', 3, 'Planning', 'employee.availability.changed')
            && EmployeeHandoff::keyPrefix('record-1') === 'employees:record-1:'
            && str_starts_with($base, EmployeeHandoff::keyPrefix('record-1'));
    }

    public function test_long_event_types_still_produce_a_stable_key_within_column_length(): bool
    {
        $eventType = str_repeat('employee.contract.', 5).'very_long_event_name';
        $key = EmployeeHandoff::idempotencyKey('6d2b8c1e-9a44-4b7e-8f10-3c5d7e9a1b02', 12, 'documents', $eventType);

        return $key === EmployeeHandoff::idempotencyKey('6d2b8c1e-9a44-4b7e-8f10-3c5d7e9a1b02', 12, 'Documents', $eventType)
            && strlen($key) <= 120
            && $key !== EmployeeHandoff::idempotencyKey('6d2b8c1e-9a44-4b7e-8f10-3c5d7e9a1b02', 12, 'documents', $eventType.'x');
    }
}
