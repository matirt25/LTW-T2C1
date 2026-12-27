<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\Employees\App\Enums\HandoffStatus;

class IntegrationHandoff extends Model
{
    use HasUuids;

    protected $table = 'emp_integration_handoffs';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'event_id',
        'source_employee_id',
        'target_module',
        'handoff_type',
        'source_version',
        'idempotency_key',
        'status',
        'status_reason',
        'payload',
        'requested_by',
        'confirmed_at',
    ];

    protected function casts(): array
    {
        return [
            'source_version' => 'integer',
            'status' => HandoffStatus::class,
            'payload' => 'array',
            'confirmed_at' => 'datetime',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'source_employee_id');
    }

    public function requester(): BelongsTo
    {
        return $this->belongsTo(User::class, 'requested_by');
    }
}
