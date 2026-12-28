<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services;

use Carbon\CarbonImmutable;
use Illuminate\Validation\ValidationException;

final class DueDateCutoff
{
    public static function fromOption(mixed $value): CarbonImmutable
    {
        if (! is_string($value)
            || ! preg_match('/\A([0-9]{4})-([0-9]{2})-([0-9]{2})\z/', $value, $parts)
            || ! checkdate((int) $parts[2], (int) $parts[3], (int) $parts[1])) {
            throw ValidationException::withMessages(['date' => '--date must be a valid date (YYYY-MM-DD).']);
        }

        return self::resolve(CarbonImmutable::createFromFormat('!Y-m-d', $value, config('app.timezone')));
    }

    /** A cutoff can restrict processing to an earlier date, never advance the application clock. */
    public static function resolve(?CarbonImmutable $date = null): CarbonImmutable
    {
        $today = CarbonImmutable::today(config('app.timezone'));
        $cutoff = $date?->setTimezone($today->getTimezone())->startOfDay() ?? $today;
        if ($cutoff->gt($today)) {
            throw ValidationException::withMessages(['date' => 'The cutoff date cannot be in the future.']);
        }

        return $cutoff;
    }
}
