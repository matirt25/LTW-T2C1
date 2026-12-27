<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services;

use App\Models\User;
use Illuminate\Support\Str;
use Modules\Employees\App\Enums\HandoffStatus;
use Illuminate\Database\Eloquent\Model;
use Modules\Employees\App\Models\IntegrationHandoff;

/**
 * Shared 2.0.0 handoff envelope for HR-FR-01…HR-FR-04 (see Docs/Architecture/CONTRACT.md §2).
 */
final class EmployeeHandoff
{
    public const CONTRACT_VERSION = '2.0.0';

    public const SOURCE = 'employees';

    /** Longest idempotency_key allowed by `emp_integration_handoffs.idempotency_key`. */
    private const KEY_MAX_LENGTH = 120;

    // Called inside the business transaction. Only the consumer can confirm delivery.
    public static function queue(
        Model $record,
        User $actor,
        string $requirement,
        string $target,
        string $eventType,
        array $payload,
    ): string {
        $event = (string) Str::uuid();
        $version = (int) $record->version;
        $sourceId = (string) $record->id;

        IntegrationHandoff::create([
            'event_id' => $event,
            'source_employee_id' => $record->employee_id,
            'source_version' => $version,
            'requested_by' => $actor->id,
            'target_module' => strtolower($target),
            'handoff_type' => $eventType,
            'status' => HandoffStatus::Pending,
            'status_reason' => 'Chờ đối soát với '.$target,
            'idempotency_key' => self::idempotencyKey($sourceId, $version, $target, $eventType),
            'payload' => self::envelope(
                eventId: $event,
                target: $target,
                eventType: $eventType,
                occurredAt: self::timestamp(),
                requirement: $requirement,
                sourceId: $sourceId,
                payload: [
                    'employee_id' => (string) $record->employee_id,
                    'source_version' => $version,
                ] + $payload,
            ),
        ]);

        return $event;
    }

    /**
     * Anti-duplication key derived only from (source, source_id, source_version, target, event_type).
     */
    public static function idempotencyKey(string $sourceId, int $sourceVersion, string $target, string $eventType): string
    {
        $target = strtolower($target);
        $key = sprintf('%s:%s:v%d:%s:%s', self::SOURCE, $sourceId, $sourceVersion, $target, $eventType);

        if (strlen($key) <= self::KEY_MAX_LENGTH) {
            return $key;
        }

        // Same tuple, stable and unique, but short enough for the storage column.
        return sprintf(
            '%s:%s:v%d:%s',
            self::SOURCE,
            $sourceId,
            $sourceVersion,
            hash('sha256', $target.'|'.$eventType)
        );
    }

    /**
     * Prefix shared by every handoff raised from one source record.
     */
    public static function keyPrefix(string $sourceId): string
    {
        return sprintf('%s:%s:', self::SOURCE, $sourceId);
    }

    /**
     * @param  array<string, mixed>  $payload  Must contain `employee_id` (UUID) and `source_version` (integer).
     * @return array<string, mixed>
     */
    public static function envelope(
        string $eventId,
        string $target,
        string $eventType,
        string $occurredAt,
        string $requirement,
        string $sourceId,
        array $payload,
    ): array {
        return [
            'contract_version' => self::CONTRACT_VERSION,
            'event_id' => $eventId,
            'source' => self::SOURCE,
            'target' => strtolower($target),
            'event_type' => $eventType,
            'occurred_at' => $occurredAt,
            'requirement' => $requirement,
            'source_id' => $sourceId,
            'payload' => $payload,
        ];
    }

    /**
     * ISO-8601 UTC instant (`...Z`) used for `occurred_at`.
     */
    public static function timestamp(?string $instant = null): string
    {
        $value = $instant === null ? now() : \Carbon\CarbonImmutable::parse($instant);

        return $value->utc()->format('Y-m-d\TH:i:s\Z');
    }
}
