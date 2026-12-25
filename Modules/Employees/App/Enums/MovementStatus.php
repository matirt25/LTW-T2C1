<?php

declare(strict_types=1);

namespace Modules\Employees\App\Enums;

enum MovementStatus: string
{
    case Proposed = 'proposed';
    case Approved = 'approved';
    case Rejected = 'rejected';
    case Cancelled = 'cancelled';
    case Applied = 'applied';

    public function label(): string
    {
        return match ($this) {
            self::Proposed => 'Đề nghị chờ duyệt',
            self::Approved => 'Đã duyệt (chờ hiệu lực)',
            self::Rejected => 'Từ chối',
            self::Cancelled => 'Đã hủy',
            self::Applied => 'Đã áp dụng',
        };
    }

    public function canTransitionTo(self $next): bool
    {
        return match ($this) {
            self::Proposed => in_array($next, [self::Approved, self::Rejected, self::Cancelled], true),
            self::Approved => in_array($next, [self::Applied, self::Cancelled], true),
            self::Rejected, self::Cancelled, self::Applied => false,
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
