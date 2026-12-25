<?php

declare(strict_types=1);

namespace Modules\Employees\App\Enums;

enum EmployeeStatus: string
{
    case PendingOnboarding = 'pending_onboarding';
    case Active = 'active';
    case Suspended = 'suspended';
    case Offboarded = 'offboarded';

    public function label(): string
    {
        return match ($this) {
            self::PendingOnboarding => 'Chờ tiếp nhận',
            self::Active => 'Đang làm việc',
            self::Suspended => 'Tạm ngưng',
            self::Offboarded => 'Đã nghỉ việc',
        };
    }

    public function canTransitionTo(self $next): bool
    {
        return match ($this) {
            self::PendingOnboarding => $next === self::Active,
            self::Active => in_array($next, [self::Suspended, self::Offboarded], true),
            self::Suspended => in_array($next, [self::Active, self::Offboarded], true),
            self::Offboarded => false,
        };
    }

    /**
     * @return list<string>
     */
    public static function values(): array
    {
        return array_map(static fn (self $case): string => $case->value, self::cases());
    }
}
