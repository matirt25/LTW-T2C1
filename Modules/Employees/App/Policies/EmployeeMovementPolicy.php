<?php

declare(strict_types=1);

namespace Modules\Employees\App\Policies;

use App\Models\User;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;

class EmployeeMovementPolicy
{
    private function hasModuleAccess(User $user): bool
    {
        return $user->can((string) config('employees_options.permissions.module', 'access Employees'));
    }

    private function isSelfEmployee(User $user, Employee $employee): bool
    {
        return $employee->user_id !== null && (int) $employee->user_id === (int) $user->id;
    }

    private function isDirectManager(User $user, Employee $employee): bool
    {
        if ($employee->manager_id === null) {
            return false;
        }

        $managerUserId = $employee->relationLoaded('manager')
            ? $employee->manager?->user_id
            : $employee->manager()->value('user_id');

        return $managerUserId !== null && (int) $managerUserId === (int) $user->id;
    }

    public function viewAny(User $user): bool
    {
        return $this->hasModuleAccess($user);
    }

    public function view(User $user, EmployeeMovement $movement): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        if (
            $user->can((string) config('employees_options.permissions.movements_view'))
            || $user->can((string) config('employees_options.permissions.movements_approve'))
            || $user->can((string) config('employees_options.permissions.movements_approve_retroactive'))
        ) {
            return true;
        }

        $employee = $movement->relationLoaded('employee') ? $movement->employee : $movement->employee()->first();
        if ($employee === null) {
            return false;
        }

        return $this->isSelfEmployee($user, $employee) || $this->isDirectManager($user, $employee);
    }

    public function create(User $user): bool
    {
        return $this->hasModuleAccess($user)
            && $user->can((string) config('employees_options.permissions.movements_create'));
    }

    public function approve(User $user, EmployeeMovement $movement): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        $employee = $movement->relationLoaded('employee') ? $movement->employee : $movement->employee()->first();
        if ($employee !== null && $this->isSelfEmployee($user, $employee)) {
            return false;
        }

        if ($movement->is_retroactive) {
            return $user->can((string) config('employees_options.permissions.movements_approve_retroactive'));
        }

        return $user->can((string) config('employees_options.permissions.movements_approve'))
            || $user->can((string) config('employees_options.permissions.movements_approve_retroactive'));
    }

    public function reject(User $user, EmployeeMovement $movement): bool
    {
        return $this->approve($user, $movement);
    }

    public function cancel(User $user, EmployeeMovement $movement): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        if ((int) $movement->created_by === (int) $user->id) {
            return true;
        }

        return $user->can((string) config('employees_options.permissions.movements_approve'))
            || $user->can((string) config('employees_options.permissions.movements_approve_retroactive'));
    }

    public function apply(User $user, EmployeeMovement $movement): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        if ($movement->is_retroactive) {
            return $user->can((string) config('employees_options.permissions.movements_approve_retroactive'));
        }

        return $user->can((string) config('employees_options.permissions.movements_apply'))
            || $user->can((string) config('employees_options.permissions.movements_approve'));
    }
}
