<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\Employees\App\Enums\ContractStatus;

final class ContractVersion extends Model
{
    use HasUuids;

    protected $table = 'emp_contract_versions';

    protected $hidden = ['creation_hash', 'idempotency_key', 'signed_document_ref', 'signature_ref'];

    protected static function booted(): void
    {
        static::updating(function (self $version): void {
            if ($version->getRawOriginal('signed_document_ref') !== null) {
                $changes = array_diff(array_keys($version->getDirty()), ['status','version','reminded_at','updated_at']);
                if ($changes) {
                    throw new \DomainException('Không thay đổi nội dung đã ký. Hãy lập bản gia hạn.');
                }
            }
        });
    }

    protected function casts(): array
    {
        return [
            'status' => ContractStatus::class,
            'valid_from' => 'immutable_date',
            'valid_to' => 'immutable_date',
            'version' => 'integer',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }

    public function previousVersion(): BelongsTo
    {
        return $this->belongsTo(self::class, 'previous_version_id');
    }
}
