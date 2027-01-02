<?php

declare(strict_types=1);

namespace Modules\Employees\App\Console;

use Carbon\CarbonImmutable;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Modules\Employees\App\Enums\HandoffStatus;
use Modules\Employees\App\Models\IntegrationHandoff;
use Modules\Employees\App\Services\EmployeeHandoff;
use Modules\Employees\App\Services\Leave\LeaveDays;

/**
 * CONTRACT.md §6: controlled conversion of legacy `emp_integration_handoffs` rows
 * (1.0.0 envelope or flat payload) to the 2.0.0 envelope.
 *
 * - Default is a read-only dry run; only `--apply` writes.
 * - `event_id` (and the primary key) are preserved; completed (`confirmed`) history is never changed.
 * - Idempotent: rows already on 2.0.0 are reported and skipped.
 * - Duplicate new idempotency keys abort the run instead of merging or deleting rows.
 */
final class MigrateHandoffsCommand extends Command
{
    protected $signature = 'employees:migrate-handoffs
        {--apply : Write the converted 2.0.0 envelope (default: dry run, no database writes)}
        {--limit=200 : Number of rows per transaction when --apply is used}';

    protected $description = 'Chuyển bản ghi handoff cũ sang envelope 2.0.0 (mặc định chỉ đọc, ghi khi có --apply).';

    /**
     * Fixed mapping for legacy flat payloads that never carried an explicit `requirement`.
     */
    private const REQUIREMENT_BY_HANDOFF_TYPE = [
        'account_access_provisioning' => 'HR-MF-01',
        'resource_effective_date_sync' => 'HR-MF-01',
        'organization_movement_sync' => 'HR-MF-02',
    ];

    private const REQUIREMENT_BY_EVENT_TYPE = [
        'employee.availability.changed' => 'HR-MF-04',
    ];

    private const ENVELOPE_KEYS = [
        'contract_version', 'event_id', 'source', 'target', 'event_type',
        'occurred_at', 'requirement', 'source_id', 'payload',
    ];

    public function handle(): int
    {
        $apply = (bool) $this->option('apply');
        $limit = max(1, (int) $this->option('limit'));

        /** @var array<string, array<string, mixed>> $plan id => converted row */
        $plan = [];
        /** @var list<array{id: string, reason: string}> $skipped */
        $skipped = [];

        IntegrationHandoff::query()->chunkById(500, function ($rows) use (&$plan, &$skipped): void {
            // Load only the calendar and ownership fields, once per chunk.
            $ids = $rows->pluck('payload.source_id')
                ->filter(static fn ($id) => is_string($id) && Str::isUuid($id))->unique();
            $leaves = $ids->isEmpty() ? [] : DB::table('emp_leave_requests')
                ->whereIn('id', $ids)->get(['id', 'employee_id', 'timezone'])->keyBy('id')->all();
            /** @var IntegrationHandoff $row */
            foreach ($rows as $row) {
                $result = $this->convert($row, $leaves);
                if (is_string($result)) {
                    $skipped[] = ['id' => (string) $row->id, 'reason' => $result];
                    continue;
                }

                $plan[(string) $row->id] = $result;
            }
        });

        foreach ($skipped as $skip) {
            $this->line(sprintf('SKIP %s — %s', $skip['id'], $skip['reason']));
        }

        $duplicates = $this->duplicates($plan);
        if ($duplicates !== []) {
            foreach ($duplicates as $id => $key) {
                $this->error(sprintf('Xung đột idempotency_key sau chuyển đổi: %s → %s', $id, $key));
            }
            $this->error('Dừng lô: khóa chống trùng mới không duy nhất. Không bản ghi nào được ghi.');

            return self::FAILURE;
        }

        foreach ($plan as $id => $row) {
            $this->line(sprintf(
                'PLAN %s — type=%s target=%s v%d key=%s',
                $id,
                $row['handoff_type'],
                $row['target_module'],
                $row['source_version'],
                $row['idempotency_key'],
            ));
        }

        $this->info(sprintf(
            'Tổng hợp: sẽ chuyển %d, bỏ qua %d (xem lý do tại từng dòng SKIP).',
            count($plan),
            count($skipped),
        ));

        if (! $apply) {
            $this->info('Dry run: không ghi vào cơ sở dữ liệu. Dùng --apply để áp dụng.');

            return self::SUCCESS;
        }

        $updated = 0;
        foreach (array_chunk($plan, $limit, true) as $batch) {
            try {
                $updated += DB::transaction(function () use ($batch): int {
                    $count = 0;
                    foreach ($batch as $id => $row) {
                        // event_id, status, source_version and the primary key stay untouched.
                        $count += DB::table('emp_integration_handoffs')
                            ->where('id', $id)
                            ->where('status', '!=', HandoffStatus::Confirmed->value)
                            ->update([
                                'target_module' => $row['target_module'],
                                'idempotency_key' => $row['idempotency_key'],
                                'payload' => json_encode($row['payload'], JSON_THROW_ON_ERROR),
                            ]);
                    }

                    return $count;
                });
            } catch (\Throwable $e) {
                $this->error('Lỗi khi ghi lô chuyển đổi: '.$e->getMessage());

                return self::FAILURE;
            }
        }

        $this->info(sprintf('Đã chuyển %d bản ghi sang envelope 2.0.0.', $updated));

        return self::SUCCESS;
    }

    /**
     * @return array<string, mixed>|string Converted row, or the reason to skip it.
     */
    private function convert(IntegrationHandoff $row, array $leaves): array|string
    {
        if ($row->status === HandoffStatus::Confirmed) {
            return 'confirmed: lịch sử đã hoàn tất, không được sửa';
        }

        $payload = is_array($row->payload) ? $row->payload : [];
        $envelope = $this->splitEnvelope($payload);
        $target = strtolower((string) $row->target_module);
        $eventType = (string) ($envelope['event_type'] ?? $row->handoff_type);
        $requirement = $this->requirement($envelope, $row, $eventType);
        if ($requirement === null) {
            return 'không xác định được requirement HR-MF-0x, cần đối soát thủ công';
        }

        $inner = $this->normalizeInner($envelope, $payload, $row);
        // Recheck pending v2 rows too: an earlier conversion used UTC dates.
        if ($requirement === 'HR-MF-04' && (isset($inner['starts_at']) || isset($inner['ends_at']))) {
            $requestId = $envelope['source_id'] ?? null;
            if (!is_string($requestId)
                || !isset($inner['starts_at'], $inner['ends_at'])
                || $inner['employee_id'] !== (string) $row->source_employee_id) {
                return 'HR-MF-04: thiếu hoặc sai tham chiếu đơn nghỉ/thời gian, cần đối soát';
            }
            $leave = $leaves[$requestId] ?? null;
            $zone = $leave?->timezone;
            static $zones = null;
            $zones ??= array_flip(timezone_identifiers_list(\DateTimeZone::ALL_WITH_BC));
            if ($leave?->employee_id !== $inner['employee_id'] || !isset($zones[$zone])) {
                return 'HR-MF-04: không tìm thấy đơn nghỉ hoặc múi giờ không hợp lệ, cần đối soát';
            }
            $start = CarbonImmutable::parse($inner['starts_at'], 'UTC');
            $end = CarbonImmutable::parse($inner['ends_at'], 'UTC');
            if ($end->lte($start)) {
                return 'HR-MF-04: khoảng nghỉ không hợp lệ, cần đối soát';
            }
            $inner = LeaveDays::effectiveDates($start, $end, $zone) + $inner;
        }
        $sourceId = (string) ($envelope['source_id'] ?? $inner['movement_id'] ?? $row->source_employee_id);
        $sourceVersion = (int) ($inner['source_version'] ?? $row->source_version);
        $occurredAt = EmployeeHandoff::timestamp((string) ($envelope['occurred_at'] ?? $row->created_at));
        $key = EmployeeHandoff::idempotencyKey($sourceId, $sourceVersion, $target, $eventType);

        $converted = [
            'handoff_type' => (string) $row->handoff_type,
            'target_module' => $target,
            'source_version' => $row->source_version,
            'idempotency_key' => $key,
            'payload' => EmployeeHandoff::envelope(
                eventId: (string) $row->event_id,
                target: $target,
                eventType: $eventType,
                occurredAt: $occurredAt,
                requirement: $requirement,
                sourceId: $sourceId,
                payload: $inner,
            ),
        ];

        $isCurrent = ($payload['contract_version'] ?? null) === EmployeeHandoff::CONTRACT_VERSION
            && (string) $row->target_module === $target
            && (string) $row->idempotency_key === $key
            && $converted['payload'] == $payload;

        return $isCurrent ? 'đã ở envelope 2.0.0' : $converted;
    }

    /**
     * @param  array<string, mixed>  $envelope
     * @return array<string, mixed>
     */
    private function normalizeInner(array $envelope, array $payload, IntegrationHandoff $row): array
    {
        $inner = isset($envelope['payload']) && is_array($envelope['payload'])
            ? $envelope['payload']
            : array_diff_key($payload, array_flip(self::ENVELOPE_KEYS));

        $employeeId = (string) ($inner['employee_id'] ?? $inner['source_employee_id'] ?? $row->source_employee_id);
        $sourceVersion = (int) ($inner['source_version'] ?? $inner['data_version'] ?? $row->source_version);

        // Legacy keys superseded by `employee_id` (UUID) and `source_version` (integer).
        unset($inner['source_employee_id'], $inner['data_version'], $inner['employee_id'], $inner['source_version']);

        $inner['employee_id'] = $employeeId;
        $inner['source_version'] = $sourceVersion;

        foreach (['effective_from', 'effective_to'] as $field) {
            if (! isset($inner[$field]) || ! is_string($inner[$field])) {
                continue;
            }
            if (preg_match('/^\d{4}-\d{2}-\d{2}$/', $inner[$field]) === 1) {
                continue;
            }
            $instant = CarbonImmutable::parse($inner[$field])->utc();
            // Hourly leave: keep the ISO-8601 UTC instants and expose YYYY-MM-DD dates.
            if ($field === 'effective_from') {
                $inner['starts_at'] = $inner['starts_at'] ?? $instant->format('Y-m-d\TH:i:s\Z');
                $inner[$field] = $instant->toDateString();
            } else {
                $inner['ends_at'] = $inner['ends_at'] ?? $instant->format('Y-m-d\TH:i:s\Z');
                $inner[$field] = $instant->subSecond()->toDateString();
            }
        }

        foreach (['starts_at', 'ends_at'] as $field) {
            if (isset($inner[$field]) && is_string($inner[$field])) {
                $inner[$field] = EmployeeHandoff::timestamp($inner[$field]);
            }
        }

        ksort($inner);

        return $inner;
    }

    /**
     * @param  array<string, mixed>  $payload
     * @return array<string, mixed>
     */
    private function splitEnvelope(array $payload): array
    {
        $envelope = [];
        foreach (self::ENVELOPE_KEYS as $key) {
            if (array_key_exists($key, $payload)) {
                $envelope[$key] = $payload[$key];
            }
        }

        return $envelope;
    }

    /**
     * @param  array<string, mixed>  $envelope
     */
    private function requirement(array $envelope, IntegrationHandoff $row, string $eventType): ?string
    {
        if (isset($envelope['requirement']) && is_string($envelope['requirement']) && $envelope['requirement'] !== '') {
            return $envelope['requirement'];
        }

        if (isset(self::REQUIREMENT_BY_EVENT_TYPE[$eventType])) {
            return self::REQUIREMENT_BY_EVENT_TYPE[$eventType];
        }

        if (str_starts_with($eventType, 'employee.contract.')) {
            return 'HR-MF-03';
        }

        return self::REQUIREMENT_BY_HANDOFF_TYPE[(string) $row->handoff_type] ?? null;
    }

    /**
     * @param  array<string, array<string, mixed>>  $plan
     * @return array<string, string> id => colliding key
     */
    private function duplicates(array $plan): array
    {
        if ($plan === []) {
            return [];
        }

        $finalKeys = [];
        foreach (DB::table('emp_integration_handoffs')->get(['id', 'idempotency_key']) as $row) {
            $finalKeys[(string) $row->id] = (string) ($plan[(string) $row->id]['idempotency_key'] ?? $row->idempotency_key);
        }

        $counts = array_count_values($finalKeys);
        $duplicates = [];
        foreach ($plan as $id => $row) {
            $key = (string) $row['idempotency_key'];
            if (($counts[$key] ?? 0) > 1) {
                $duplicates[(string) $id] = $key;
            }
        }

        return $duplicates;
    }
}
