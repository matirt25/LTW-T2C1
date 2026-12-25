<?php

declare(strict_types=1);

namespace Modules\Employees\App\Policies;

use App\Models\User;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeDocument;

class EmployeePolicy
{
    private function hasModuleAccess(User $user): bool
    {
        return $user->can((string) config('employees_options.permissions.module', 'access Employees'));
    }

    private function isSelf(User $user, Employee $employee): bool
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

    public function view(User $user, Employee $employee): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        if (
            $user->can((string) config('employees_options.permissions.onboarding_view'))
            || $user->can((string) config('employees_options.permissions.onboarding_approve'))
        ) {
            return true;
        }

        return $this->isSelf($user, $employee) || $this->isDirectManager($user, $employee);
    }

    public function create(User $user): bool
    {
        return $this->hasModuleAccess($user)
            && $user->can((string) config('employees_options.permissions.onboarding_create'));
    }

    public function update(User $user, Employee $employee): bool
    {
        return $this->hasModuleAccess($user)
            && $user->can((string) config('employees_options.permissions.onboarding_create'));
    }

    public function submit(User $user, Employee $employee): bool
    {
        return $this->hasModuleAccess($user)
            && $user->can((string) config('employees_options.permissions.onboarding_submit'));
    }

    public function approve(User $user, Employee $employee): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        if (! $user->can((string) config('employees_options.permissions.onboarding_approve'))) {
            return false;
        }

        // Separation of duties: an employee cannot self-approve their own onboarding.
        return ! $this->isSelf($user, $employee);
    }

    /**
     * Sensitive PII has its own explicit permission.
     * Direct managers do NOT automatically gain access to PII.
     */
    public function viewPii(User $user, Employee $employee): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        if ($this->isSelf($user, $employee)) {
            return true;
        }

        return $user->can((string) config('employees_options.permissions.pii_view'));
    }

    public function managePii(User $user, Employee $employee): bool
    {
        return $this->hasModuleAccess($user)
            && $user->can((string) config('employees_options.permissions.pii_manage'));
    }

    public function uploadDocument(User $user, Employee $employee): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        return $this->isSelf($user, $employee)
            || $user->can((string) config('employees_options.permissions.onboarding_create'));
    }

    public function updateDocumentConsent(User $user, Employee $employee): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        return $this->isSelf($user, $employee)
            || $user->can((string) config('employees_options.permissions.pii_manage'));
    }

    public function downloadDocument(User $user, Employee $employee, EmployeeDocument $document): bool
    {
        if (! $this->hasModuleAccess($user)) {
            return false;
        }

        if ($document->employee_id !== $employee->id) {
            return false;
        }

        if ($this->isSelf($user, $employee)) {
            return true;
        }

        if ($document->is_sensitive_pii) {
            return $user->can((string) config('employees_options.permissions.pii_view'))
                && $user->can((string) config('employees_options.permissions.documents_download'));
        }

        return $user->can((string) config('employees_options.permissions.documents_download'));
    }
}
