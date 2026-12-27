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
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\OnboardingStage;

class Employee extends Model
{
    use HasUuids;

    protected $table = 'emp_employees';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'user_id',
        'employee_code',
        'full_name',
        'work_email',
        'work_phone',
        'company_id',
        'department_id',
        'position_id',
        'job_title',
        'manager_id',
        'parent_employee_id',
        'start_date',
        'effective_date',
        'status',
        'onboarding_stage',
        'rejection_reason',
        'version',
        'idempotency_key',
        'creation_hash',
        'created_by',
        'submitted_by',
        'submitted_at',
        'approved_by',
        'approved_at',
        'activated_at',
    ];

    protected $hidden = ['creation_hash'];

    protected function casts(): array
    {
        return [
            'start_date' => 'date',
            'effective_date' => 'date',
            'status' => EmployeeStatus::class,
            'onboarding_stage' => OnboardingStage::class,
            'version' => 'integer',
            'submitted_at' => 'datetime',
            'approved_at' => 'datetime',
            'activated_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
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
        return $this->belongsTo(self::class, 'manager_id');
    }

    public function directReports(): HasMany
    {
        return $this->hasMany(self::class, 'manager_id');
    }

    public function parentEmployee(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_employee_id');
    }

    public function pii(): HasOne
    {
        return $this->hasOne(EmployeePii::class, 'employee_id');
    }

    public function checklistItems(): HasMany
    {
        return $this->hasMany(OnboardingChecklistItem::class, 'employee_id')->orderBy('code');
    }

    public function documents(): HasMany
    {
        return $this->hasMany(EmployeeDocument::class, 'employee_id')->latest();
    }

    public function audits(): HasMany
    {
        return $this->hasMany(OnboardingAudit::class, 'employee_id')->latest('created_at');
    }

    public function handoffs(): HasMany
    {
        return $this->hasMany(IntegrationHandoff::class, 'source_employee_id')->latest();
    }

    public function movements(): HasMany
    {
        return $this->hasMany(EmployeeMovement::class, 'employee_id')->latest();
    }

    public function workHistories(): HasMany
    {
        return $this->hasMany(EmployeeWorkHistory::class, 'employee_id')->orderByDesc('valid_from');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function submitter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'submitted_by');
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    /**
     * Multi-DBMS case-insensitive search (works on MySQL, PostgreSQL, SQL Server).
     */
    public function scopeSearchInsensitive(Builder $query, ?string $term): Builder
    {
        $term = trim((string) $term);
        if ($term === '') {
            return $query;
        }

        $escaped = str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], mb_strtolower($term));
        $pattern = '%'.$escaped.'%';

        return $query->where(function (Builder $sub) use ($pattern): void {
            $sub->whereRaw('LOWER(employee_code) LIKE ?', [$pattern])
                ->orWhereRaw('LOWER(full_name) LIKE ?', [$pattern])
                ->orWhereRaw('LOWER(work_email) LIKE ?', [$pattern])
                ->orWhereRaw('LOWER(job_title) LIKE ?', [$pattern]);
        });
    }

    /**
     * Scope records visible to the authenticated user (server-side row ACL).
     */
    public function scopeVisibleTo(Builder $query, User $user): Builder
    {
        if (
            $user->can((string) config('employees_options.permissions.onboarding_view'))
            || $user->can((string) config('employees_options.permissions.onboarding_approve'))
        ) {
            return $query;
        }

        return $query->where(function (Builder $sub) use ($user): void {
            $sub->where('user_id', $user->id)
                ->orWhereHas('manager', static function (Builder $mgr) use ($user): void {
                    $mgr->where('user_id', $user->id);
                });
        });
    }

    /**
     * @return list<array{code: string, label: string}>
     */
    public function missingRequiredChecklistItems(): array
    {
        return $this->checklistItems()
            ->where('is_required', true)
            ->where('is_completed', false)
            ->get(['code', 'label'])
            ->map(static fn (OnboardingChecklistItem $item): array => [
                'code' => $item->code,
                'label' => $item->label,
            ])
            ->all();
    }
}
