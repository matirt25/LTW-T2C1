<?php

declare(strict_types=1);

namespace Modules\Employees\App\Enums;

enum HandoffStatus: string
{
    case Pending = 'pending';
    case Dispatched = 'dispatched';
    case Confirmed = 'confirmed';
    case Failed = 'failed';

    public function label(): string
    {
        return match ($this) {
            self::Pending => 'Chờ đối soát / tích hợp',
            self::Dispatched => 'Đã gửi sang phân hệ đích',
            self::Confirmed => 'Đã xác nhận',
            self::Failed => 'Thất bại',
        };
    }
}
