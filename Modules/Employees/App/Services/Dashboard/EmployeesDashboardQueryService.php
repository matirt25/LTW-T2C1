<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Dashboard;

use App\Models\User;
use Illuminate\Support\Facades\Schema;
use Modules\Employees\App\Enums\ContractStatus;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\LeaveStatus;
use Modules\Employees\App\Enums\MovementStatus;
use Modules\Employees\App\Enums\OnboardingStage;
use Modules\Employees\App\Models\ContractVersion;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\LeaveRequest;

/**
 * ACL-scoped read-side metrics for Employees Dashboard (SPECIFICATION.md UI-02).
 * Never counts or exposes records outside the authenticated user's visibility scope.
 */
final class EmployeesDashboardQueryService
{
    /**
     * @return array<string, mixed>
     */
    public function summaryForUser(User $user): array
    {
        $visibleEmployees = Employee::query()->visibleTo($user);
        $scopedRows = (clone $visibleEmployees)
            ->with('department:id,code,name')
            ->get([
                'id',
                'employee_code',
                'full_name',
                'job_title',
                'department_id',
                'status',
                'onboarding_stage',
                'start_date',
                'updated_at',
            ]);

        $visibleEmployeeIds = $scopedRows->pluck('id')->all();
        $totalEmployees = count($visibleEmployeeIds);
        $activeEmployees = $scopedRows
            ->filter(static fn (Employee $e): bool => $e->status === EmployeeStatus::Active)
            ->count();
        $pendingOnboarding = $scopedRows
            ->filter(static fn (Employee $e): bool => $e->status === EmployeeStatus::PendingOnboarding)
            ->count();
        $awaitingOnboardingApproval = $scopedRows
            ->filter(static fn (Employee $e): bool => $e->status === EmployeeStatus::PendingOnboarding
                && $e->onboarding_stage === OnboardingStage::PendingApproval)
            ->count();

        $departmentBreakdown = $scopedRows
            ->groupBy(static fn (Employee $e): string => $e->department?->code ?? 'UNASSIGNED')
            ->map(static function ($group) use ($totalEmployees): array {
                /** @var Employee $first */
                $first = $group->first();
                $count = $group->count();
                $active = $group->filter(static fn (Employee $e): bool => $e->status === EmployeeStatus::Active)->count();

                return [
                    'code' => $first->department?->code ?? 'N/A',
                    'name' => $first->department?->name ?? 'Chưa phân phòng',
                    'count' => $count,
                    'active' => $active,
                    'percent' => $totalEmployees > 0 ? (int) round(($count / $totalEmployees) * 100) : 0,
                ];
            })
            ->sortByDesc('count')
            ->values()
            ->take(5)
            ->all();

        $recentEmployees = $scopedRows
            ->sortByDesc(static fn (Employee $e): int => $e->updated_at?->getTimestamp() ?? 0)
            ->values()
            ->take(5);

        $pendingTransfers = 0;
        $approvedFutureTransfers = 0;
        if (Schema::hasTable('emp_employee_movements')) {
            $movementsBase = EmployeeMovement::query()->visibleTo($user);
            $pendingTransfers = (clone $movementsBase)
                ->where('status', MovementStatus::Proposed->value)
                ->count();
            $approvedFutureTransfers = (clone $movementsBase)
                ->where('status', MovementStatus::Approved->value)
                ->count();
        }

        $pendingContracts = 0;
        $expiringContracts = 0;
        if (Schema::hasTable('emp_contract_versions') && $visibleEmployeeIds !== []) {
            $canManageContracts = $user->can('employees.contract.create')
                || $user->can('employees.contract.approve')
                || $user->can('employees.contract.sign');

            $contractsBase = ContractVersion::query()
                ->whereIn('employee_id', $visibleEmployeeIds);

            if (! $canManageContracts) {
                $contractsBase->whereNotIn('status', [
                    ContractStatus::Draft->value,
                    ContractStatus::PendingApproval->value,
                    ContractStatus::Rejected->value,
                ]);
            }

            $pendingContracts = (clone $contractsBase)
                ->whereIn('status', [
                    ContractStatus::PendingApproval->value,
                    ContractStatus::PendingSignature->value,
                ])
                ->count();

            $expiringContracts = (clone $contractsBase)
                ->where('status', ContractStatus::Active->value)
                ->whereNotNull('valid_to')
                ->whereDate('valid_to', '<=', now()->addDays(30)->toDateString())
                ->count();
        }

        $pendingLeaves = 0;
        $approvedUpcomingLeaves = 0;
        if (Schema::hasTable('emp_leave_requests') && $visibleEmployeeIds !== []) {
            $leavesBase = LeaveRequest::query()
                ->whereIn('employee_id', $visibleEmployeeIds);

            $pendingLeaves = (clone $leavesBase)
                ->whereIn('status', [
                    LeaveStatus::PendingApproval->value,
                    LeaveStatus::CancellationRequested->value,
                ])
                ->count();

            $approvedUpcomingLeaves = (clone $leavesBase)
                ->where('status', LeaveStatus::Approved->value)
                ->where('ends_at', '>=', now()->toDateTimeString())
                ->count();
        }

        $linkedEmployee = Employee::query()
            ->where('user_id', $user->id)
            ->where('status', EmployeeStatus::Active->value)
            ->first(['id', 'employee_code', 'full_name', 'job_title']);

        return [
            'total_employees' => $totalEmployees,
            'active_employees' => $activeEmployees,
            'pending_onboarding' => $pendingOnboarding,
            'awaiting_onboarding_approval' => $awaitingOnboardingApproval,
            'pending_transfers' => $pendingTransfers,
            'approved_future_transfers' => $approvedFutureTransfers,
            'pending_contracts' => $pendingContracts,
            'expiring_contracts' => $expiringContracts,
            'pending_leaves' => $pendingLeaves,
            'approved_upcoming_leaves' => $approvedUpcomingLeaves,
            'total_pending_actions' => $awaitingOnboardingApproval + $pendingTransfers + $pendingContracts + $pendingLeaves,
            'department_breakdown' => $departmentBreakdown,
            'recent_employees' => $recentEmployees,
            'linked_employee' => $linkedEmployee,
        ];
    }
}
