<?php

declare(strict_types=1);

namespace Modules\Employees\App\Policies;

use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\LeaveRequest;

final class LeavePolicy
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
        if (!$creating && $user->can('employees.leave.reassign')) {
            return $query;
        }
        if (!$creating && $user->can('employees.leave.approve')) {
            return $query->where(fn ($q) => $q->whereKey($me->id)
                ->orWhere('manager_id', $me->id)
                ->orWhereIn('id', LeaveRequest::query()->where('approver_id', $me->id)->select('employee_id')));
        }
        return $query->whereKey($me->id);
    }

    public function actions(User $user, LeaveRequest $item): array
    {
        $me = $this->staff($user);
        $e = $item->employee;
        if ($e->status !== EmployeeStatus::Active || $e->company_id != $me->company_id) {
            return [];
        }
        $self = $me->id === $e->id;
        // HR-FR-04: only the approver retained at submit time may decide, while still eligible.
        $isRetainedApprover = !$self && $item->approver_id !== null
            && (int) $item->approver_id === (int) $me->id
            && $user->can('employees.leave.approve');
        $canReassign = !$self && $user->can('employees.leave.approve')
            && $user->can('employees.leave.reassign');
        return match ($item->status->value) {
            'draft' => $self ? ['submit', 'withdraw'] : [],
            'pending_approval' => $isRetainedApprover ? ['approve', 'reject']
                : ($self ? ['withdraw'] : ($canReassign ? ['reassign'] : [])),
            'approved' => $self ? ['cancel'] : [],
            'cancellation_requested' => $isRetainedApprover ? ['refund', 'retain']
                : ($canReassign ? ['reassign'] : []),
            default => [],
        };
    }
}
