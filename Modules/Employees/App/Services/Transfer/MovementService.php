<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Transfer;

use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Modules\Employees\App\Contracts\MovementPlanningHandoffContract;
use Modules\Employees\App\DTOs\ProposeMovementData;
use Modules\Employees\App\Enums\MovementStatus;
use Modules\Employees\App\Events\EmployeeMovementApplied;
use Modules\Employees\App\Exceptions\MovementConflictException;
use Modules\Employees\App\Exceptions\OnboardingValidationException;
use Modules\Employees\App\Models\Company;
use Modules\Employees\App\Models\Department;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\Position;

final class MovementService
{
    public function __construct(
        private readonly MovementValidator $validator,
        private readonly WorkHistoryTimelineManager $timeline,
        private readonly MovementAuditLogger $auditLogger,
        private readonly MovementPlanningHandoffContract $planningHandoff,
    ) {}

    public function propose(User $actor, ProposeMovementData $data, ?CarbonImmutable $today = null): EmployeeMovement
    {
        Gate::forUser($actor)->authorize('create', EmployeeMovement::class);

        $creationHash = $data->creationHash();
        $findByKey = static fn (): ?EmployeeMovement => EmployeeMovement::query()
            ->where('idempotency_key', $data->idempotencyKey)
            ->first();

        if (($existing = $findByKey()) !== null) {
            return $this->resolveIdempotentReplay($existing, $creationHash);
        }

        abort_unless(Str::isUuid($data->employeeId), 404);
        $employee = Employee::with(['company', 'department', 'position', 'manager'])->findOrFail($data->employeeId);

        $isRetroactive = $this->validator->assertCanPropose($employee, $data, $today);

        $beforeSnapshot = $this->timeline->snapshotFromEmployee($employee);
        $afterSnapshot = $this->buildAfterSnapshot($data);

        try {
            return DB::transaction(function () use (
                $actor,
                $employee,
                $data,
                $creationHash,
                $isRetroactive,
                $beforeSnapshot,
                $afterSnapshot,
            ): EmployeeMovement {
                $movement = EmployeeMovement::query()->create([
                    'employee_id' => $employee->id,
                    'parent_movement_id' => $data->parentMovementId,
                    'change_type' => $data->changeType,
                    'before_snapshot' => $beforeSnapshot,
                    'after_snapshot' => $afterSnapshot,
                    'target_company_id' => $data->targetCompanyId,
                    'target_department_id' => $data->targetDepartmentId,
                    'target_position_id' => $data->targetPositionId,
                    'target_job_title' => $data->targetJobTitle,
                    'target_manager_id' => $data->targetManagerId,
                    'effective_date' => $data->effectiveDate,
                    'reason' => $data->reason,
                    'reference_basis' => $data->referenceBasis,
                    'attachment_document_id' => $data->attachmentDocumentId,
                    'is_retroactive' => $isRetroactive,
                    'retroactive_reconciled' => false,
                    'status' => MovementStatus::Proposed,
                    'version' => 1,
                    'idempotency_key' => $data->idempotencyKey,
                    'creation_hash' => $creationHash,
                    'created_by' => $actor->id,
                ]);

                $this->auditLogger->record(
                    movement: $movement,
                    actor: $actor,
                    action: 'movement.proposed',
                    fromStatus: null,
                    toStatus: MovementStatus::Proposed,
                    reason: $data->reason,
                    beforeSummary: $beforeSnapshot,
                    afterSummary: $afterSnapshot,
                );

                return $movement->load(['employee', 'targetCompany', 'targetDepartment', 'targetPosition', 'targetManager', 'audits']);
            });
        } catch (UniqueConstraintViolationException) {
            if (($winner = $findByKey()) !== null) {
                return $this->resolveIdempotentReplay($winner, $creationHash);
            }

            throw new MovementConflictException('Đề nghị biến động bị xung đột mã yêu cầu.', 'movement_idempotency_race');
        }
    }

    /**
     * Approve a proposed movement.
     * - Retroactive movements require `employees.movements.approve_retroactive` AND an explicit reconciliation note.
     * - Future movements (`effective_date > today`) remain `approved` and DO NOT mutate `emp_employees` early!
     * - Due/retroactive movements (`effective_date <= today`) apply atomically in the same transaction.
     */
    public function approve(
        User $actor,
        EmployeeMovement $movement,
        int $expectedVersion,
        ?string $decisionReason = null,
        ?string $reconciliationNote = null,
        ?CarbonImmutable $today = null,
    ): EmployeeMovement {
        Gate::forUser($actor)->authorize('approve', $movement);

        $trimmedReconciliation = $reconciliationNote !== null ? trim($reconciliationNote) : '';
        if ($movement->is_retroactive && $trimmedReconciliation === '') {
            throw OnboardingValidationException::withMessages([
                'reconciliation_note' => [
                    'Biến động hồi tố bắt buộc nhập biên bản/ghi chú đối soát liên quan trước khi duyệt.',
                ],
            ]);
        }

        $todayDate = ($today ?? CarbonImmutable::today())->startOfDay();

        return DB::transaction(function () use (
            $actor,
            $movement,
            $expectedVersion,
            $decisionReason,
            $trimmedReconciliation,
            $todayDate,
        ): EmployeeMovement {
            $locked = EmployeeMovement::query()->whereKey($movement->id)->lockForUpdate()->firstOrFail();
            $this->assertVersionMatches($locked, $expectedVersion);

            if ($locked->status !== MovementStatus::Proposed) {
                throw new MovementConflictException(
                    'Chỉ có thể phê duyệt đề nghị đang ở trạng thái chờ duyệt (proposed).',
                    'invalid_status_for_approve'
                );
            }

            $this->validator->assertNoOverlappingEffectiveDate(
                $locked->employee_id,
                $locked->effective_date->toDateString(),
                $locked->id
            );

            $now = now();
            $locked->fill([
                'status' => MovementStatus::Approved,
                'decision_reason' => $decisionReason !== null && trim($decisionReason) !== '' ? trim($decisionReason) : null,
                'approved_by' => $actor->id,
                'approved_at' => $now,
                'retroactive_reconciled' => $locked->is_retroactive,
                'retroactive_reconciliation_note' => $locked->is_retroactive ? $trimmedReconciliation : null,
                'retroactive_reconciled_by' => $locked->is_retroactive ? $actor->id : null,
                'retroactive_reconciled_at' => $locked->is_retroactive ? $now : null,
                'version' => $locked->version + 1,
            ])->save();

            $this->auditLogger->record(
                movement: $locked,
                actor: $actor,
                action: $locked->is_retroactive ? 'movement.approved_retroactive' : 'movement.approved',
                fromStatus: MovementStatus::Proposed,
                toStatus: MovementStatus::Approved,
                reason: $locked->is_retroactive ? $trimmedReconciliation : $locked->decision_reason,
                beforeSummary: $locked->before_snapshot,
                afterSummary: $locked->after_snapshot,
            );

            // HR-RQ-CORE-02: Future-dated movement MUST NOT apply early before effective_date.
            $effectiveDate = CarbonImmutable::parse($locked->effective_date->toDateString())->startOfDay();
            if ($effectiveDate->gt($todayDate)) {
                return $locked->fresh(['employee', 'targetCompany', 'targetDepartment', 'targetPosition', 'targetManager', 'audits']);
            }

            return $this->applyInsideTransaction($actor, $locked);
        });
    }

    public function reject(User $actor, EmployeeMovement $movement, int $expectedVersion, string $reason): EmployeeMovement
    {
        Gate::forUser($actor)->authorize('reject', $movement);

        $trimmed = trim($reason);
        if ($trimmed === '') {
            throw OnboardingValidationException::withMessages([
                'reason' => ['Vui lòng nhập lý do từ chối đề nghị biến động.'],
            ]);
        }

        return DB::transaction(function () use ($actor, $movement, $expectedVersion, $trimmed): EmployeeMovement {
            $locked = EmployeeMovement::query()->whereKey($movement->id)->lockForUpdate()->firstOrFail();
            $this->assertVersionMatches($locked, $expectedVersion);

            if (! $locked->status->canTransitionTo(MovementStatus::Rejected)) {
                throw new MovementConflictException('Đề nghị hiện không thể chuyển sang trạng thái từ chối.', 'invalid_status_for_reject');
            }

            $fromStatus = $locked->status;
            $locked->fill([
                'status' => MovementStatus::Rejected,
                'decision_reason' => $trimmed,
                'approved_by' => $actor->id,
                'approved_at' => now(),
                'version' => $locked->version + 1,
            ])->save();

            $this->auditLogger->record(
                movement: $locked,
                actor: $actor,
                action: 'movement.rejected',
                fromStatus: $fromStatus,
                toStatus: MovementStatus::Rejected,
                reason: $trimmed,
            );

            return $locked->fresh(['employee', 'audits']);
        });
    }

    public function cancel(User $actor, EmployeeMovement $movement, int $expectedVersion, string $reason): EmployeeMovement
    {
        Gate::forUser($actor)->authorize('cancel', $movement);

        $trimmed = trim($reason);
        if ($trimmed === '') {
            throw OnboardingValidationException::withMessages([
                'reason' => ['Vui lòng nhập lý do hủy đề nghị biến động.'],
            ]);
        }

        return DB::transaction(function () use ($actor, $movement, $expectedVersion, $trimmed): EmployeeMovement {
            $locked = EmployeeMovement::query()->whereKey($movement->id)->lockForUpdate()->firstOrFail();
            $this->assertVersionMatches($locked, $expectedVersion);

            if (! $locked->status->canTransitionTo(MovementStatus::Cancelled)) {
                throw new MovementConflictException('Đề nghị đã xử lý xong không thể hủy.', 'invalid_status_for_cancel');
            }

            $fromStatus = $locked->status;
            $locked->fill([
                'status' => MovementStatus::Cancelled,
                'decision_reason' => $trimmed,
                'version' => $locked->version + 1,
            ])->save();

            $this->auditLogger->record(
                movement: $locked,
                actor: $actor,
                action: 'movement.cancelled',
                fromStatus: $fromStatus,
                toStatus: MovementStatus::Cancelled,
                reason: $trimmed,
            );

            return $locked->fresh(['employee', 'audits']);
        });
    }

    /**
     * Apply an already-approved movement once its effective_date has been reached.
     */
    public function applyDueMovement(
        User $actor,
        EmployeeMovement $movement,
        int $expectedVersion,
        ?CarbonImmutable $today = null,
    ): EmployeeMovement {
        Gate::forUser($actor)->authorize('apply', $movement);

        $todayDate = ($today ?? CarbonImmutable::today())->startOfDay();

        return DB::transaction(function () use ($actor, $movement, $expectedVersion, $todayDate): EmployeeMovement {
            $locked = EmployeeMovement::query()->whereKey($movement->id)->lockForUpdate()->firstOrFail();
            $this->assertVersionMatches($locked, $expectedVersion);

            if ($locked->status !== MovementStatus::Approved) {
                throw new MovementConflictException('Chỉ có thể áp dụng đề nghị đang ở trạng thái đã duyệt (approved).', 'invalid_status_for_apply');
            }

            $effectiveDate = CarbonImmutable::parse($locked->effective_date->toDateString())->startOfDay();
            if ($effectiveDate->gt($todayDate)) {
                throw new MovementConflictException(
                    sprintf('Chưa đến ngày hiệu lực (%s); không được áp dụng sớm biến động tương lai.', $effectiveDate->toDateString()),
                    'effective_date_not_reached'
                );
            }

            if ($locked->is_retroactive && ! $locked->retroactive_reconciled) {
                throw new MovementConflictException(
                    'Biến động hồi tố chưa có xác nhận đối soát nên không thể áp dụng.',
                    'retroactive_not_reconciled'
                );
            }

            return $this->applyInsideTransaction($actor, $locked);
        });
    }

    /**
     * Batch-apply all approved movements whose effective_date <= $asOfDate (used by scheduler/CLI).
     */
    public function applyAllDueMovements(?CarbonImmutable $asOfDate = null): int
    {
        $cutoff = ($asOfDate ?? CarbonImmutable::today())->startOfDay();
        $due = EmployeeMovement::query()
            ->where('status', MovementStatus::Approved->value)
            ->whereDate('effective_date', '<=', $cutoff->toDateString())
            ->orderBy('effective_date')
            ->get();

        $appliedCount = 0;
        foreach ($due as $movement) {
            if ($movement->is_retroactive && ! $movement->retroactive_reconciled) {
                continue;
            }

            $actor = User::query()->find($movement->approved_by ?? $movement->created_by);
            if ($actor === null) {
                continue;
            }

            DB::transaction(function () use ($actor, $movement, $cutoff, &$appliedCount): void {
                $locked = EmployeeMovement::query()->whereKey($movement->id)->lockForUpdate()->first();
                if ($locked === null || $locked->status !== MovementStatus::Approved) {
                    return;
                }

                // HR-FR-02: never apply before `effective_date`, even if the row changed meanwhile.
                if ($locked->effective_date->copy()->startOfDay()->gt($cutoff)) {
                    return;
                }

                $this->applyInsideTransaction($actor, $locked);
                $appliedCount++;
            });
        }

        return $appliedCount;
    }

    private function applyInsideTransaction(User $actor, EmployeeMovement $locked): EmployeeMovement
    {
        $employee = Employee::query()->whereKey($locked->employee_id)->lockForUpdate()->firstOrFail();

        $historySlice = $this->timeline->recordAppliedMovement($employee, $locked, $actor);

        // Update current work profile on `emp_employees` ONLY if this slice is the latest open-ended period.
        if ($historySlice->valid_to === null) {
            $employee->fill([
                'company_id' => $locked->target_company_id,
                'department_id' => $locked->target_department_id,
                'position_id' => $locked->target_position_id,
                'job_title' => $locked->target_job_title,
                'manager_id' => $locked->target_manager_id,
                'effective_date' => $locked->effective_date,
                'version' => $employee->version + 1,
            ])->save();
        }

        $locked->fill([
            'status' => MovementStatus::Applied,
            'applied_by' => $actor->id,
            'applied_at' => now(),
            'version' => $locked->version + 1,
        ])->save();

        $eventId = (string) Str::uuid();
        $this->planningHandoff->recordMovementHandoffs($locked, $employee, $actor, $eventId);

        $this->auditLogger->record(
            movement: $locked,
            actor: $actor,
            action: 'movement.applied',
            fromStatus: MovementStatus::Approved,
            toStatus: MovementStatus::Applied,
            reason: $locked->reason,
            beforeSummary: $locked->before_snapshot,
            afterSummary: $locked->after_snapshot,
        );

        $event = new EmployeeMovementApplied(
            eventId: $eventId,
            movementId: $locked->id,
            sourceEmployeeId: $employee->id,
            employeeCode: $employee->employee_code,
            effectiveDate: $locked->effective_date->toDateString(),
            dataVersion: $locked->version,
            actorId: $actor->id,
            isRetroactive: $locked->is_retroactive,
        );

        DB::afterCommit(static function () use ($event): void {
            event($event);
        });

        return $locked->fresh([
            'employee',
            'targetCompany',
            'targetDepartment',
            'targetPosition',
            'targetManager',
            'workHistory',
            'audits',
        ]);
    }

    private function resolveIdempotentReplay(EmployeeMovement $existing, string $incomingHash): EmployeeMovement
    {
        if (! hash_equals($existing->creation_hash, $incomingHash)) {
            throw new MovementConflictException(
                'Idempotency key đã được sử dụng cho đề nghị biến động khác; không tự ghi đè.',
                'idempotency_key_conflict'
            );
        }

        return $existing->load(['employee', 'targetCompany', 'targetDepartment', 'targetPosition', 'targetManager', 'audits']);
    }

    private function assertVersionMatches(EmployeeMovement $movement, int $expectedVersion): void
    {
        if ($movement->version !== $expectedVersion) {
            throw new MovementConflictException(
                sprintf(
                    'Đề nghị biến động đã thay đổi bởi thao tác khác (hiện tại: v%d, gửi lên: v%d). Vui lòng tải lại trang trước khi thao tác.',
                    $movement->version,
                    $expectedVersion
                ),
                'version_conflict'
            );
        }
    }

    /**
     * @return array<string, mixed>
     */
    private function buildAfterSnapshot(ProposeMovementData $data): array
    {
        $company = Company::query()->find($data->targetCompanyId);
        $department = Department::query()->find($data->targetDepartmentId);
        $position = Position::query()->find($data->targetPositionId);
        $manager = $data->targetManagerId !== null ? Employee::query()->find($data->targetManagerId) : null;

        return [
            'company_id' => $data->targetCompanyId,
            'company_code' => $company?->code,
            'company_name' => $company?->name,
            'department_id' => $data->targetDepartmentId,
            'department_code' => $department?->code,
            'department_name' => $department?->name,
            'position_id' => $data->targetPositionId,
            'position_code' => $position?->code,
            'position_title' => $position?->title,
            'job_title' => $data->targetJobTitle,
            'manager_id' => $data->targetManagerId,
            'manager_code' => $manager?->employee_code,
            'manager_name' => $manager?->full_name,
            'effective_date' => $data->effectiveDate,
        ];
    }
}
