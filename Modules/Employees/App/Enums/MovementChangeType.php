<?php

declare(strict_types=1);

namespace Modules\Employees\App\Enums;

enum MovementChangeType: string
{
    case DepartmentTransfer = 'department_transfer';
    case PositionChange = 'position_change';
    case ManagerChange = 'manager_change';
    case Promotion = 'promotion';
    case WorkProfileAdjustment = 'work_profile_adjustment';

    public function label(): string
    {
        return match ($this) {
            self::DepartmentTransfer => 'Điều chuyển đơn vị / phòng ban',
            self::PositionChange => 'Thay đổi vị trí / chức danh',
            self::ManagerChange => 'Thay đổi quản lý trực tiếp',
            self::Promotion => 'Bổ nhiệm / thăng chức',
            self::WorkProfileAdjustment => 'Điều chỉnh hồ sơ công việc',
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
