<?php

declare(strict_types=1);

namespace Modules\Employees\App\Enums;

enum OnboardingStage: string
{
    case Draft = 'draft';
    case PendingApproval = 'pending_approval';
    case Rejected = 'rejected';
    case Approved = 'approved';

    public function label(): string
    {
        return match ($this) {
            self::Draft => 'Đang thu thập hồ sơ',
            self::PendingApproval => 'Chờ duyệt tiếp nhận',
            self::Rejected => 'Bị từ chối / cần điều chỉnh',
            self::Approved => 'Đã duyệt (chờ kích hoạt theo ngày vào làm)',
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
