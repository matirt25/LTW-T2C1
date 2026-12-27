<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services;

use App\Models\User;
use Illuminate\Support\Str;
use Modules\Employees\App\Enums\HandoffStatus;
use Illuminate\Database\Eloquent\Model;
use Modules\Employees\App\Models\IntegrationHandoff;

final class EmployeeHandoff
{
    // Called inside the business transaction. Only the consumer can confirm delivery.
    public static function queue(
        Model $record,
        User $actor,
        string $target,
        string $eventType,
        array $payload,
    ): string {
        $contract = match ($target) {
            'Sign', 'Documents' => true,
            'Planning' => false,
        };
        $event = (string) Str::uuid();
        $version = (int) $record->version;
        $key = ($contract ? 'contract:' : 'leave:').$record->id.':'.$version;
        IntegrationHandoff::create([
            'event_id' => $event,
            'source_employee_id' => $record->employee_id,
            'source_version' => $version,
            'requested_by' => $actor->id,
            'target_module' => $target,
            'handoff_type' => $eventType,
            'status' => HandoffStatus::Pending,
            'status_reason' => 'Chờ đối soát với '.$target,
            'idempotency_key' => $key,
            'payload' => [
                'contract_version' => '1.0.0',
                'event_id' => $event,
                'source' => 'employees',
                'target' => strtolower($target),
                'event_type' => $eventType,
                'occurred_at' => now()->toAtomString(),
                'requirement' => $contract ? 'HR-MF-03' : 'HR-MF-04',
                'source_id' => $record->id,
                'payload' => [
                    'employee_id' => $record->employee_id,
                    'source_version' => $version,
                ] + $payload,
            ],
        ]);

        return $event;
    }
}
