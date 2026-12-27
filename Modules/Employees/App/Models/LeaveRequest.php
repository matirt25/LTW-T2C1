<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Modules\Employees\App\Enums\LeaveStatus;

final class LeaveRequest extends Model
{
    use HasUuids;

    protected $table = 'emp_leave_requests';

    protected $hidden = ['creation_hash', 'idempotency_key'];

    protected function casts(): array
    {
        return [
            'status' => LeaveStatus::class,
            'starts_at' => 'string',
            'ends_at' => 'string',
            'version' => 'integer',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class);
    }
}
