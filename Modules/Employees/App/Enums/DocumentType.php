<?php

declare(strict_types=1);

namespace Modules\Employees\App\Enums;

enum DocumentType: string
{
    case Resume = 'resume';
    case IdDocument = 'id_document';
    case Degree = 'degree';
    case OfferLetter = 'offer_letter';
    case Other = 'other';

    public function label(): string
    {
        return match ($this) {
            self::Resume => 'Hồ sơ năng lực (Resume/CV)',
            self::IdDocument => 'Giấy tờ định danh',
            self::Degree => 'Bằng cấp / Chứng chỉ',
            self::OfferLetter => 'Thư mời nhận việc',
            self::Other => 'Tài liệu khác',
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
