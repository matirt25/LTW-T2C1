<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use LogicException;

class MovementAudit extends Model
{
    use HasUuids;

    protected $table = 'emp_movement_audits';

    public $incrementing = false;

    protected $keyType = 'string';

    public $timestamps = false;

    protected $fillable = [
        'movement_id',
        'employee_id',
        'actor_id',
        'action',
        'from_status',
        'to_status',
        'movement_version',
        'reason',
        'before_summary',
        'after_summary',
        'created_at',
    ];

    protected function casts(): array
    {
        return [
            'movement_version' => 'integer',
            'before_summary' => 'array',
            'after_summary' => 'array',
            'created_at' => 'datetime',
        ];
    }

    protected static function booted(): void
    {
        static::updating(static function (): never {
            throw new LogicException('Movement audit logs are immutable and cannot be modified.');
        });
        static::deleting(static function (): never {
            throw new LogicException('Movement audit logs are immutable and cannot be deleted.');
        });
    }

    public function movement(): BelongsTo
    {
        return $this->belongsTo(EmployeeMovement::class, 'movement_id');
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
