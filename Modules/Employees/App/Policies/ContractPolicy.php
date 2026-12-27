<?php

declare(strict_types=1);

namespace Modules\Employees\App\Policies;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Modules\Employees\App\Enums\ContractStatus;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\ContractVersion;

final class ContractPolicy
{
    public function staff(User $user): Employee
    {
        abort_unless($user->can('access Employees'), 403);
        return Employee::where('user_id', $user->id)->where('status', 'active')
            ->first() ?? abort(403, 'Cần liên kết tài khoản với nhân viên đang làm việc.');
    }

    public function visible(User $user, bool $creating = false): Builder
    {
        $me = $this->staff($user);
        $query = Employee::where('company_id', $me->company_id);
        if ($creating && !$user->can('employees.contract.create')) {
            return $query->whereRaw('1 = 0');
        }
        if ($this->canManage($user)) {
            return $query->where('department_id', $me->department_id);
        }
        return $query->whereKey($me->id);
    }

    public function canManage(User $user): bool
    {
        return $user->can('employees.contract.create')
            || $user->can('employees.contract.approve')
            || $user->can('employees.contract.sign');
    }

    /** @return list<string> */
    public function visibleStatuses(User $user): array
    {
        if ($this->canManage($user)) {
            return array_column(ContractStatus::cases(), 'value');
        }

        return [
            ContractStatus::PendingSignature->value,
            ContractStatus::Signed->value,
            ContractStatus::Active->value,
            ContractStatus::Expired->value,
            ContractStatus::Terminated->value,
        ];
    }

    public function visibleContracts(User $user): Builder
    {
        return ContractVersion::whereIn('employee_id', $this->visible($user)->select('id'))
            ->whereIn('status', $this->visibleStatuses($user));
    }

    public function actions(User $user, ContractVersion $item): array
    {
        $me = $this->staff($user);
        $e = $item->employee;
        if ($e->status !== EmployeeStatus::Active || $e->company_id != $me->company_id) {
            return [];
        }
        $self = $me->id === $e->id;
        if ($me->department_id != $e->department_id) {
            return [];
        }
        $writer = $user->can('employees.contract.create');
        $reviewer = !$self && $item->created_by != $user->id && $user->can('employees.contract.approve');
        return match ($item->status->value) {
            'draft' => $writer ? ['submit', 'withdraw'] : [],
            'pending_approval' => $reviewer ? ['approve', 'reject'] : [],
            'pending_signature' => !$self && $user->can('employees.contract.sign') ? ['sign'] : [],
            'signed', 'active', 'expired' => $writer ? ['renew'] : [],
            default => [],
        };
    }
}
