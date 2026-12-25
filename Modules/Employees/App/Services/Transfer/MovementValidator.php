<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Transfer;

use Carbon\CarbonImmutable;
use Illuminate\Support\Str;
use Modules\Employees\App\DTOs\ProposeMovementData;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\MovementStatus;
use Modules\Employees\App\Exceptions\MovementConflictException;
use Modules\Employees\App\Exceptions\OnboardingValidationException;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeDocument;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Services\Onboarding\OrganizationAssignmentValidator;

final class MovementValidator
{
    public function __construct(
        private readonly OrganizationAssignmentValidator $orgValidator,
    ) {}

    public function assertCanPropose(Employee $employee, ProposeMovementData $data, ?CarbonImmutable $today = null): bool
    {
        if ($employee->status !== EmployeeStatus::Active) {
            throw OnboardingValidationException::withMessages([
                'employee_id' => ['Chỉ có thể tạo đề nghị biến động cho nhân viên đang có hồ sơ hiệu lực (active).'],
            ]);
        }

        $this->orgValidator->assertOrganizationValid(
            companyId: $data->targetCompanyId,
            departmentId: $data->targetDepartmentId,
            positionId: $data->targetPositionId,
            managerId: $data->targetManagerId,
            parentEmployeeId: null,
            selfEmployeeId: $employee->id,
        );

        $this->assertNoManagerCycle($employee->id, $data->targetManagerId);
        $this->assertParentAndAttachmentValid($employee->id, $data->parentMovementId, $data->attachmentDocumentId);
        $this->assertHasActualChange($employee, $data);

        $effectiveDate = CarbonImmutable::parse($data->effectiveDate)->startOfDay();
        $todayDate = ($today ?? CarbonImmutable::today())->startOfDay();

        $baselineStart = $employee->start_date !== null
            ? CarbonImmutable::parse($employee->start_date->toDateString())->startOfDay()
            : null;
        if ($baselineStart !== null && $effectiveDate->lt($baselineStart)) {
            throw OnboardingValidationException::withMessages([
                'effective_date' => [
                    sprintf(
                        'Ngày hiệu lực (%s) không được sớm hơn ngày bắt đầu làm việc của nhân viên (%s).',
                        $effectiveDate->toDateString(),
                        $baselineStart->toDateString()
                    ),
                ],
            ]);
        }

        $isRetroactive = $effectiveDate->lt($todayDate);
        if ($isRetroactive) {
            $maxDays = config('employees_options.retroactive_movement_max_days');
            if ($maxDays !== null && $effectiveDate->diffInDays($todayDate) > (int) $maxDays) {
                throw OnboardingValidationException::withMessages([
                    'effective_date' => [sprintf('Biến động hồi tố vượt quá giới hạn %d ngày theo cấu hình.', (int) $maxDays)],
                ]);
            }
        }

        $this->assertNoOverlappingEffectiveDate($employee->id, $effectiveDate->toDateString());

        return $isRetroactive;
    }

    public function assertNoOverlappingEffectiveDate(
        string $employeeId,
        string $effectiveDate,
        ?string $ignoreMovementId = null,
    ): void {
        $sameDateQuery = EmployeeMovement::query()
            ->where('employee_id', $employeeId)
            ->whereDate('effective_date', $effectiveDate)
            ->whereIn('status', [
                MovementStatus::Proposed->value,
                MovementStatus::Approved->value,
                MovementStatus::Applied->value,
            ]);

        if ($ignoreMovementId !== null) {
            $sameDateQuery->where('id', '!=', $ignoreMovementId);
        }

        $conflict = $sameDateQuery->first();
        if ($conflict !== null) {
            throw new MovementConflictException(
                sprintf(
                    'Ngày hiệu lực %s bị chồng lấn với đề nghị biến động #%s (trạng thái: %s). Hãy chọn ngày hiệu lực khác hoặc hủy/xử lý quyết định hiện có trước.',
                    $effectiveDate,
                    substr($conflict->id, 0, 8),
                    $conflict->status->label()
                ),
                'overlapping_effective_date'
            );
        }

        // Also block conflicting unapplied future movements on overlapping approval timelines when another approved movement exists at a later/same date.
        $laterPendingQuery = EmployeeMovement::query()
            ->where('employee_id', $employeeId)
            ->where('status', MovementStatus::Approved->value)
            ->whereDate('effective_date', '<=', $effectiveDate);

        if ($ignoreMovementId !== null) {
            $laterPendingQuery->where('id', '!=', $ignoreMovementId);
        }

        $earlierApproved = $laterPendingQuery->first();
        if ($earlierApproved !== null) {
            throw new MovementConflictException(
                sprintf(
                    'Đang có quyết định đã duyệt chờ áp dụng vào ngày %s (#%s). Hãy áp dụng hoặc hủy quyết định trước để tránh chồng lấn chuỗi hiệu lực.',
                    $earlierApproved->effective_date?->toDateString(),
                    substr($earlierApproved->id, 0, 8)
                ),
                'pending_approved_overlap'
            );
        }
    }

    private function assertNoManagerCycle(string $employeeId, ?string $targetManagerId): void
    {
        if ($targetManagerId === null) {
            return;
        }

        $cursor = $targetManagerId;
        $visited = [$employeeId => true];
        $depth = 0;

        while ($cursor !== null && $depth < 20) {
            if (isset($visited[$cursor])) {
                throw OnboardingValidationException::withMessages([
                    'target_manager_id' => ['Cấp quản lý mới tạo vòng lặp báo cáo (cycle). Vui lòng chọn quản lý khác.'],
                ]);
            }
            $visited[$cursor] = true;
            $cursor = Employee::query()->whereKey($cursor)->value('manager_id');
            $depth++;
        }
    }

    private function assertParentAndAttachmentValid(
        string $employeeId,
        ?string $parentMovementId,
        ?string $attachmentDocumentId,
    ): void {
        if ($parentMovementId !== null) {
            $validParent = Str::isUuid($parentMovementId) && EmployeeMovement::query()
                ->whereKey($parentMovementId)
                ->where('employee_id', $employeeId)
                ->exists();
            if (! $validParent) {
                throw OnboardingValidationException::withMessages([
                    'parent_movement_id' => ['Đề nghị biến động gốc liên kết không tồn tại hoặc không thuộc nhân viên này.'],
                ]);
            }
        }

        if ($attachmentDocumentId !== null) {
            $validDoc = Str::isUuid($attachmentDocumentId) && EmployeeDocument::query()
                ->whereKey($attachmentDocumentId)
                ->where('employee_id', $employeeId)
                ->exists();
            if (! $validDoc) {
                throw OnboardingValidationException::withMessages([
                    'attachment_document_id' => ['Tài liệu căn cứ đính kèm không thuộc hồ sơ nhân viên này.'],
                ]);
            }
        }
    }

    private function assertHasActualChange(Employee $employee, ProposeMovementData $data): void
    {
        $sameOrg = (int) $employee->company_id === $data->targetCompanyId
            && (int) $employee->department_id === $data->targetDepartmentId
            && (int) $employee->position_id === $data->targetPositionId
            && mb_strtolower(trim($employee->job_title)) === mb_strtolower($data->targetJobTitle)
            && $employee->manager_id === $data->targetManagerId;

        if ($sameOrg) {
            throw OnboardingValidationException::withMessages([
                'target_department_id' => ['Thông tin biến động mới phải có ít nhất một thay đổi so với hồ sơ công việc hiện tại.'],
            ]);
        }
    }
}
