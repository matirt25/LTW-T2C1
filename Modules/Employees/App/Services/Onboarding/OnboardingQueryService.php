<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Onboarding;

use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\OnboardingStage;
use Modules\Employees\App\Models\Company;
use Modules\Employees\App\Models\Department;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeDocument;
use Modules\Employees\App\Models\Position;

/**
 * CQRS Read-Side Query Service for HR-FR-01.
 * Keeps all Eloquent queries and ACL-scoped eager-loading out of Controllers.
 */
final class OnboardingQueryService
{
    public function paginateVisible(
        User $user,
        string $search = '',
        string $status = '',
        string $stage = '',
    ): LengthAwarePaginator {
        Gate::forUser($user)->authorize('viewAny', Employee::class);

        $query = Employee::query()
            ->with(['company', 'department', 'position', 'manager'])
            ->visibleTo($user)
            ->searchInsensitive($search);

        if ($status !== '' && in_array($status, EmployeeStatus::values(), true)) {
            $query->where('status', $status);
        }

        if ($stage !== '' && in_array($stage, OnboardingStage::values(), true)) {
            $query->where('onboarding_stage', $stage);
        }

        return $query
            ->latest()
            ->paginate((int) config('employees_options.page_size', 15))
            ->withQueryString();
    }

    public function findEmployeeOrFail(string $employeeId): Employee
    {
        abort_unless(Str::isUuid($employeeId), 404);

        return Employee::query()->findOrFail($employeeId);
    }

    public function findDocumentOrFail(Employee $employee, string $documentId): EmployeeDocument
    {
        abort_unless(Str::isUuid($documentId), 404);

        return EmployeeDocument::query()
            ->where('employee_id', $employee->id)
            ->findOrFail($documentId);
    }

    public function loadDetailForUser(User $user, Employee $employee): Employee
    {
        Gate::forUser($user)->authorize('view', $employee);

        $relations = [
            'company',
            'department',
            'position',
            'manager',
            'checklistItems',
            'documents',
            'audits.actor',
            'handoffs',
        ];

        if (Gate::forUser($user)->allows('viewPii', $employee)) {
            $relations[] = 'pii';
        }

        return $employee->load($relations);
    }

    public function loadForEdit(User $user, Employee $employee): Employee
    {
        Gate::forUser($user)->authorize('update', $employee);

        $relations = ['checklistItems'];
        if (Gate::forUser($user)->allows('viewPii', $employee)) {
            $relations[] = 'pii';
        }

        return $employee->load($relations);
    }

    /**
     * @return array<string, mixed>
     */
    public function formOptions(?string $excludeManagerEmployeeId = null): array
    {
        $managersQuery = Employee::query()
            ->where('status', EmployeeStatus::Active->value)
            ->orderBy('full_name');

        if ($excludeManagerEmployeeId !== null) {
            $managersQuery->where('id', '!=', $excludeManagerEmployeeId);
        }

        return [
            'companies' => Company::query()->where('is_active', true)->orderBy('name')->get(),
            'departments' => Department::query()->where('is_active', true)->orderBy('name')->get(),
            'positions' => Position::query()->where('is_active', true)->where('is_approved', true)->orderBy('title')->get(),
            'managers' => $managersQuery->get(['id', 'employee_code', 'full_name']),
            'users' => User::query()->orderBy('name')->get(['id', 'name', 'email']),
        ];
    }
}
