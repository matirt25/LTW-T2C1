<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeeWorkHistory extends Model
{
    use HasUuids;

    protected $table = 'emp_employee_work_histories';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'employee_id',
        'movement_id',
        'company_id',
        'department_id',
        'position_id',
        'job_title',
        'manager_id',
        'valid_from',
        'valid_to',
        'source_type',
        'change_reason',
        'recorded_by',
    ];

    protected function casts(): array
    {
        return [
            'valid_from' => 'date',
            'valid_to' => 'date',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id');
    }

    public function movement(): BelongsTo
    {
        return $this->belongsTo(EmployeeMovement::class, 'movement_id');
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'department_id');
    }

    public function position(): BelongsTo
    {
        return $this->belongsTo(Position::class, 'position_id');
    }

    public function manager(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'manager_id');
    }

    public function recorder(): BelongsTo
    {
        return $this->belongsTo(User::class, 'recorded_by');
    }

    /**
     * Multi-DBMS effective-dated range lookup for HR-AC-02 (`as_of_date`).
     */
    public function scopeEffectiveAt(Builder $query, string $asOfDate): Builder
    {
        return $query
            ->where('valid_from', '<=', $asOfDate)
            ->where(static function (Builder $sub) use ($asOfDate): void {
                $sub->whereNull('valid_to')
                    ->orWhere('valid_to', '>=', $asOfDate);
            });
    }
}
