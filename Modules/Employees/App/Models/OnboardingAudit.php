<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use LogicException;

class OnboardingAudit extends Model
{
    use HasUuids;

    protected $table = 'emp_onboarding_audits';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'employee_id',
        'actor_id',
        'action',
        'from_status',
        'to_status',
        'from_stage',
        'to_stage',
        'employee_version',
        'reason',
        'metadata',
        'created_at',
    ];

    protected function casts(): array
    {
        return [
            'employee_version' => 'integer',
            'metadata' => 'array',
            'created_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        static::updating(static function (): never {
            throw new LogicException('Audit logs are immutable and cannot be modified.');
        });
        static::deleting(static function (): never {
            throw new LogicException('Audit logs are immutable and cannot be deleted.');
        });
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id');
    }

    public function actor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'actor_id');
    }
}
