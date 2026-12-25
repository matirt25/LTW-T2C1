<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Modules\Employees\App\Enums\MovementChangeType;
use Modules\Employees\App\Enums\MovementStatus;

class EmployeeMovement extends Model
{
    use HasUuids;

    protected $table = 'emp_employee_movements';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'employee_id',
        'parent_movement_id',
        'change_type',
        'before_snapshot',
        'after_snapshot',
        'target_company_id',
        'target_department_id',
        'target_position_id',
        'target_job_title',
        'target_manager_id',
        'effective_date',
        'reason',
        'reference_basis',
        'attachment_document_id',
        'is_retroactive',
        'retroactive_reconciled',
        'retroactive_reconciliation_note',
        'retroactive_reconciled_by',
        'retroactive_reconciled_at',
        'status',
        'decision_reason',
        'version',
        'idempotency_key',
        'creation_hash',
        'created_by',
        'approved_by',
        'approved_at',
        'applied_by',
        'applied_at',
    ];

    protected $hidden = ['creation_hash'];

    protected function casts(): array
    {
        return [
            'change_type' => MovementChangeType::class,
            'before_snapshot' => 'array',
            'after_snapshot' => 'array',
            'effective_date' => 'date',
            'is_retroactive' => 'boolean',
            'retroactive_reconciled' => 'boolean',
            'retroactive_reconciled_at' => 'datetime',
            'status' => MovementStatus::class,
            'version' => 'integer',
            'approved_at' => 'datetime',
            'applied_at' => 'datetime',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id');
    }

    public function parentMovement(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_movement_id');
    }

    public function childAdjustments(): HasMany
    {
        return $this->hasMany(self::class, 'parent_movement_id');
    }

    public function targetCompany(): BelongsTo
    {
        return $this->belongsTo(Company::class, 'target_company_id');
    }

    public function targetDepartment(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'target_department_id');
    }

    public function targetPosition(): BelongsTo
    {
        return $this->belongsTo(Position::class, 'target_position_id');
    }

    public function targetManager(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'target_manager_id');
    }

    public function attachmentDocument(): BelongsTo
    {
        return $this->belongsTo(EmployeeDocument::class, 'attachment_document_id');
    }

    public function workHistory(): HasOne
    {
        return $this->hasOne(EmployeeWorkHistory::class, 'movement_id');
    }

    public function audits(): HasMany
    {
        return $this->hasMany(MovementAudit::class, 'movement_id')->latest('created_at');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public function applier(): BelongsTo
    {
        return $this->belongsTo(User::class, 'applied_by');
    }

    public function reconciler(): BelongsTo
    {
        return $this->belongsTo(User::class, 'retroactive_reconciled_by');
    }

    public function scopeSearchInsensitive(Builder $query, ?string $term): Builder
    {
        $term = trim((string) $term);
        if ($term === '') {
            return $query;
        }

        $escaped = str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], mb_strtolower($term));
        $pattern = '%'.$escaped.'%';

        return $query->where(function (Builder $sub) use ($pattern): void {
            $sub->whereRaw('LOWER(target_job_title) LIKE ?', [$pattern])
                ->orWhereRaw('LOWER(reference_basis) LIKE ?', [$pattern])
                ->orWhereHas('employee', static function (Builder $emp) use ($pattern): void {
                    $emp->whereRaw('LOWER(employee_code) LIKE ?', [$pattern])
                        ->orWhereRaw('LOWER(full_name) LIKE ?', [$pattern]);
                });
        });
    }

    public function scopeVisibleTo(Builder $query, User $user): Builder
    {
        if (
            $user->can((string) config('employees_options.permissions.movements_view'))
            || $user->can((string) config('employees_options.permissions.movements_approve'))
            || $user->can((string) config('employees_options.permissions.movements_approve_retroactive'))
        ) {
            return $query;
        }

        return $query->whereHas('employee', static function (Builder $emp) use ($user): void {
            $emp->where('user_id', $user->id)
                ->orWhereHas('manager', static function (Builder $mgr) use ($user): void {
                    $mgr->where('user_id', $user->id);
                });
        });
    }
}
