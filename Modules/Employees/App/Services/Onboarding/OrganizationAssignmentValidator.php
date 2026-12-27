<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Onboarding;

use Illuminate\Support\Str;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Exceptions\OnboardingConflictException;
use Modules\Employees\App\Exceptions\OnboardingValidationException;
use Modules\Employees\App\Models\Company;
use Modules\Employees\App\Models\Department;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\Position;

final class OrganizationAssignmentValidator
{
    public function assertOrganizationValid(
        int $companyId,
        int $departmentId,
        int $positionId,
        ?string $managerId,
        ?string $parentEmployeeId,
        ?string $selfEmployeeId = null,
    ): void {
        if (! Company::query()->whereKey($companyId)->where('is_active', true)->exists()) {
            throw OnboardingValidationException::withMessages([
                'company_id' => ['Công ty/đơn vị không tồn tại hoặc đã ngừng hoạt động.'],
            ]);
        }

        $deptValid = Department::query()
            ->whereKey($departmentId)
            ->where('company_id', $companyId)
            ->where('is_active', true)
            ->exists();
        if (! $deptValid) {
            throw OnboardingValidationException::withMessages([
                'department_id' => ['Phòng ban không hợp lệ hoặc không thuộc công ty đã chọn.'],
            ]);
        }

        $posValid = Position::query()
            ->whereKey($positionId)
            ->where('department_id', $departmentId)
            ->where('is_active', true)
            ->where('is_approved', true)
            ->exists();
        if (! $posValid) {
            throw OnboardingValidationException::withMessages([
                'position_id' => ['Vị trí công việc chưa được phê duyệt hoặc không thuộc phòng ban đã chọn.'],
            ]);
        }

        $this->assertManagerValid($managerId, $selfEmployeeId);
        $this->assertParentEmployeeValid($parentEmployeeId);
    }

    public function assertNoDuplicateIdentity(
        string $employeeCode,
        string $workEmail,
        ?int $userId,
        ?string $ignoreEmployeeId = null,
    ): void {
        $codeQuery = Employee::query()->whereRaw('LOWER(employee_code) = ?', [mb_strtolower($employeeCode)]);
        if ($ignoreEmployeeId !== null) {
            $codeQuery->where('id', '!=', $ignoreEmployeeId);
        }
        if ($codeQuery->exists()) {
            throw new OnboardingConflictException(
                sprintf('Mã nhân viên "%s" đã tồn tại. Vui lòng đối chiếu trước khi tạo mới.', $employeeCode),
                'duplicate_employee_code'
            );
        }

        $emailQuery = Employee::query()->whereRaw('LOWER(work_email) = ?', [mb_strtolower($workEmail)]);
        if ($ignoreEmployeeId !== null) {
            $emailQuery->where('id', '!=', $ignoreEmployeeId);
        }
        if ($emailQuery->exists()) {
            throw new OnboardingConflictException(
                sprintf('Email công việc "%s" đã được gán cho hồ sơ khác.', $workEmail),
                'duplicate_work_email'
            );
        }

        if ($userId === null) {
            return;
        }

        $userQuery = Employee::query()->where('user_id', $userId);
        if ($ignoreEmployeeId !== null) {
            $userQuery->where('id', '!=', $ignoreEmployeeId);
        }
        if ($userQuery->exists()) {
            throw new OnboardingConflictException(
                'Tài khoản người dùng ERP này đã được liên kết với một hồ sơ nhân viên khác.',
                'duplicate_user_link'
            );
        }
    }

    private function assertManagerValid(?string $managerId, ?string $selfEmployeeId): void
    {
        if ($managerId === null) {
            return;
        }

        if (! Str::isUuid($managerId)) {
            throw OnboardingValidationException::withMessages([
                'manager_id' => ['Mã quản lý trực tiếp không hợp lệ.'],
            ]);
        }

        if ($selfEmployeeId !== null && $managerId === $selfEmployeeId) {
            throw OnboardingValidationException::withMessages([
                'manager_id' => ['Nhân viên không thể là quản lý trực tiếp của chính mình.'],
            ]);
        }

        $isActiveManager = Employee::query()
            ->whereKey($managerId)
            ->where('status', EmployeeStatus::Active->value)
            ->exists();
        if (! $isActiveManager) {
            throw OnboardingValidationException::withMessages([
                'manager_id' => ['Quản lý trực tiếp phải là nhân viên đang hoạt động (active).'],
            ]);
        }
    }

    private function assertParentEmployeeValid(?string $parentEmployeeId): void
    {
        if ($parentEmployeeId === null) {
            return;
        }

        if (! Str::isUuid($parentEmployeeId) || ! Employee::query()->whereKey($parentEmployeeId)->exists()) {
            throw OnboardingValidationException::withMessages([
                'parent_employee_id' => ['Hồ sơ gốc liên kết không tồn tại.'],
            ]);
        }
    }
}
