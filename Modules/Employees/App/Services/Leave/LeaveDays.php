<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Leave;

use Carbon\CarbonImmutable;
use Modules\Employees\App\Models\LeaveRequest;

final class LeaveDays
{
    /** Convert a half-open UTC interval to inclusive dates on the original leave calendar. */
    public static function effectiveDates(CarbonImmutable $start, CarbonImmutable $end, string $zone): array
    {
        return [
            'effective_from' => $start->setTimezone($zone)->toDateString(),
            'effective_to' => $end->subSecond()->setTimezone($zone)->toDateString(),
        ];
    }

    // Existing balances, signed ledger deltas and API clients use the demo's 8-hour unit.
    // This conversion is for storage only. Shift length never determines the day charge.
    private const UNITS_PER_DAY = 480;

    public static function toLedger(int $days): int
    {
        return $days * self::UNITS_PER_DAY;
    }

    public static function fromLedger(?int $units): int|float|null
    {
        return $units === null ? null : $units / self::UNITS_PER_DAY;
    }

    public static function label(int $units): string
    {
        $number = number_format(self::fromLedger($units), 3, ',', '');
        return rtrim(rtrim($number, '0'), ',').' ngày phép';
    }

    // Use one calendar for the entire workforce, including requests with a client-supplied offset.
    private static function localDay(string $utc): CarbonImmutable
    {
        return CarbonImmutable::parse($utc, 'UTC')->setTimezone(config('app.timezone'))->startOfDay();
    }

    private static function exclusiveDayEnd(string $utc): CarbonImmutable
    {
        $end = CarbonImmutable::parse($utc, 'UTC')->setTimezone(config('app.timezone'));
        return $end->isStartOfDay() ? $end : $end->addDay()->startOfDay();
    }

    public static function bounds(LeaveRequest $request): array
    {
        return [
            self::localDay($request->starts_at)->utc()->toDateTimeString(),
            self::exclusiveDayEnd($request->ends_at)->utc()->toDateTimeString(),
        ];
    }

    /** Count the union of local working dates, with shifts ordered by start time. */
    public static function countScheduled(LeaveRequest $request, iterable $shifts): int
    {
        $days = 0;
        $next = null;
        foreach ($shifts as $shift) {
            $from = max($request->starts_at, $shift->starts_at);
            $to = min($request->ends_at, $shift->ends_at);
            if ($from >= $to) {
                continue;
            }

            $first = self::localDay($from);
            $end = self::exclusiveDayEnd($to);
            if ($next !== null && $first < $next) {
                $first = $next;
            }
            if ($first < $end) {
                $days += (int) $first->diffInDays($end);
                $next = $end;
            }
        }
        return $days;
    }
}
