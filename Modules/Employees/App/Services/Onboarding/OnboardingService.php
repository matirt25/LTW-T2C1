<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Onboarding;

use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;
use Modules\Employees\App\Contracts\AccessProvisioningHandoffContract;
use Modules\Employees\App\DTOs\CreateOnboardingData;
use Modules\Employees\App\DTOs\UpdateOnboardingData;
use Modules\Employees\App\Enums\DocumentType;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\OnboardingStage;
use Modules\Employees\App\Events\EmployeeOnboardingActivated;
use Modules\Employees\App\Exceptions\OnboardingConflictException;
use Modules\Employees\App\Exceptions\OnboardingValidationException;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeDocument;
use Modules\Employees\App\Services\DueDateCutoff;

final class OnboardingService
{
    public function __construct(
        private readonly AccessProvisioningHandoffContract $handoff,
        private readonly OrganizationAssignmentValidator $validator,
        private readonly OnboardingChecklistManager $checklistManager,
        private readonly EmployeePiiManager $piiManager,
        private readonly OnboardingAuditLogger $auditLogger,
        private readonly EmployeeDocumentService $documentService,
    ) {}

    public function create(User $actor, CreateOnboardingData $data): Employee
    {
        Gate::forUser($actor)->authorize('create', Employee::class);

        $creationHash = $data->creationHash();
        $findByKey = static fn (): ?Employee => Employee::query()
            ->where('idempotency_key', $data->idempotencyKey)
            ->first();

        if (($existing = $findByKey()) !== null) {
            return $this->resolveIdempotentReplay($existing, $creationHash);
        }

        $this->validator->assertOrganizationValid(
            companyId: $data->companyId,
            departmentId: $data->departmentId,
            positionId: $data->positionId,
            managerId: $data->managerId,
            parentEmployeeId: $data->parentEmployeeId,
        );
        $this->validator->assertNoDuplicateIdentity($data->employeeCode, $data->workEmail, $data->userId);

        if ($this->piiManager->hasValues($data->pii) && ! $actor->can((string) config('employees_options.permissions.pii_manage'))) {
            abort(403, 'Bạn không có quyền nhập thông tin nhạy cảm (PII).');
        }

        try {
            return DB::transaction(function () use ($actor, $data, $creationHash): Employee {
                $employee = Employee::query()->create([
                    'user_id' => $data->userId,
                    'employee_code' => $data->employeeCode,
                    'full_name' => $data->fullName,
                    'work_email' => $data->workEmail,
                    'work_phone' => $data->workPhone,
                    'company_id' => $data->companyId,
                    'department_id' => $data->departmentId,
                    'position_id' => $data->positionId,
                    'job_title' => $data->jobTitle,
                    'manager_id' => $data->managerId,
                    'parent_employee_id' => $data->parentEmployeeId,
                    'start_date' => $data->startDate,
                    'effective_date' => $data->effectiveDate,
                    'status' => EmployeeStatus::PendingOnboarding,
                    'onboarding_stage' => OnboardingStage::Draft,
                    'version' => 1,
                    'idempotency_key' => $data->idempotencyKey,
                    'creation_hash' => $creationHash,
                    'created_by' => $actor->id,
                ]);

                if ($this->piiManager->hasValues($data->pii)) {
                    $this->piiManager->upsert($employee, $data->pii);
                }

                $this->checklistManager->initialize($employee, $actor, $data->checklistStatuses);

                $this->auditLogger->record(
                    employee: $employee,
                    actor: $actor,
                    action: 'onboarding.created',
                    fromStatus: null,
                    toStatus: EmployeeStatus::PendingOnboarding,
                    fromStage: null,
                    toStage: OnboardingStage::Draft,
                    metadata: [
                        'employee_code' => $employee->employee_code,
                        'department_id' => $employee->department_id,
                        'position_id' => $employee->position_id,
                        'effective_date' => $employee->effective_date?->toDateString(),
                    ],
                );

                return $employee->load(['company', 'department', 'position', 'manager', 'checklistItems', 'audits']);
            });
        } catch (UniqueConstraintViolationException) {
            if (($winner = $findByKey()) !== null) {
                return $this->resolveIdempotentReplay($winner, $creationHash);
            }

            throw new OnboardingConflictException(
                'Mã nhân viên, email công việc hoặc tài khoản liên kết đã tồn tại trong hệ thống.',
                'duplicate_employee_identity'
            );
        }
    }

    public function update(User $actor, Employee $employee, UpdateOnboardingData $data): Employee
    {
        Gate::forUser($actor)->authorize('update', $employee);

        if ($data->pii !== null && $this->piiManager->hasValues($data->pii)) {
            Gate::forUser($actor)->authorize('managePii', $employee);
        }

        $this->validator->assertOrganizationValid(
            companyId: $data->companyId,
            departmentId: $data->departmentId,
            positionId: $data->positionId,
            managerId: $data->managerId,
            parentEmployeeId: null,
            selfEmployeeId: $employee->id,
        );

        return DB::transaction(function () use ($actor, $employee, $data): Employee {
            $locked = Employee::query()->whereKey($employee->id)->lockForUpdate()->firstOrFail();
            $this->assertVersionMatches($locked, $data->expectedVersion);

            if ($locked->status !== EmployeeStatus::PendingOnboarding) {
                throw new OnboardingConflictException(
                    'Hồ sơ đã kích hoạt không thể chỉnh sửa qua luồng tiếp nhận; hãy dùng luồng biến động nhân sự (HR-MF-02).',
                    'already_activated'
                );
            }

            $this->validator->assertNoDuplicateIdentity(
                employeeCode: $locked->employee_code,
                workEmail: $data->workEmail,
                userId: $data->userId,
                ignoreEmployeeId: $locked->id,
            );

            $fromStage = $locked->onboarding_stage;
            $nextStage = $fromStage === OnboardingStage::Rejected ? OnboardingStage::Draft : $fromStage;

            $locked->fill([
                'user_id' => $data->userId,
                'full_name' => $data->fullName,
                'work_email' => $data->workEmail,
                'work_phone' => $data->workPhone,
                'company_id' => $data->companyId,
                'department_id' => $data->departmentId,
                'position_id' => $data->positionId,
                'job_title' => $data->jobTitle,
                'manager_id' => $data->managerId,
                'start_date' => $data->startDate,
                'effective_date' => $data->effectiveDate,
                'onboarding_stage' => $nextStage,
                'version' => $locked->version + 1,
            ])->save();

            if ($data->pii !== null && $this->piiManager->hasValues($data->pii)) {
                $this->piiManager->upsert($locked, $data->pii);
            }

            if ($data->checklistStatuses !== null) {
                $this->checklistManager->sync($locked, $actor, $data->checklistStatuses);
            }

            $this->auditLogger->record(
                employee: $locked,
                actor: $actor,
                action: 'onboarding.updated',
                fromStatus: $locked->status,
                toStatus: $locked->status,
                fromStage: $fromStage,
                toStage: $nextStage,
                reason: $data->adjustmentReason,
                metadata: [
                    'department_id' => $locked->department_id,
                    'position_id' => $locked->position_id,
                    'missing_checklist_count' => count($locked->missingRequiredChecklistItems()),
                ],
            );

            return $locked->fresh(['company', 'department', 'position', 'manager', 'checklistItems', 'documents', 'audits']);
        });
    }

    public function submitForApproval(User $actor, Employee $employee, int $expectedVersion, ?string $note = null): Employee
    {
        Gate::forUser($actor)->authorize('submit', $employee);

        return DB::transaction(function () use ($actor, $employee, $expectedVersion, $note): Employee {
            $locked = Employee::query()->whereKey($employee->id)->lockForUpdate()->firstOrFail();
            $this->assertVersionMatches($locked, $expectedVersion);

            if ($locked->status !== EmployeeStatus::PendingOnboarding) {
                throw new OnboardingConflictException('Chỉ có thể trình duyệt hồ sơ đang ở trạng thái chờ tiếp nhận.', 'invalid_status_for_submit');
            }

            if (! in_array($locked->onboarding_stage, [OnboardingStage::Draft, OnboardingStage::Rejected], true)) {
                throw new OnboardingConflictException('Hồ sơ hiện không ở giai đoạn có thể trình duyệt.', 'invalid_stage_for_submit');
            }

            $missing = $locked->missingRequiredChecklistItems();
            if ($missing !== []) {
                $labels = array_map(static fn (array $i): string => sprintf('%s (%s)', $i['label'], $i['code']), $missing);
                throw OnboardingValidationException::withMessages([
                    'checklist' => ['Hồ sơ vẫn giữ trạng thái chờ tiếp nhận (pending_onboarding) do còn thiếu mục bắt buộc: '.implode('; ', $labels)],
                ]);
            }

            $fromStage = $locked->onboarding_stage;
            $locked->fill([
                'onboarding_stage' => OnboardingStage::PendingApproval,
                'submitted_by' => $actor->id,
                'submitted_at' => now(),
                'version' => $locked->version + 1,
            ])->save();

            $this->auditLogger->record(
                employee: $locked,
                actor: $actor,
                action: 'onboarding.submitted',
                fromStatus: $locked->status,
                toStatus: $locked->status,
                fromStage: $fromStage,
                toStage: OnboardingStage::PendingApproval,
                reason: $note,
                metadata: ['submitted_by' => $actor->id],
            );

            return $locked->fresh(['company', 'department', 'position', 'manager', 'checklistItems', 'audits']);
        });
    }

    public function reject(User $actor, Employee $employee, int $expectedVersion, string $reason): Employee
    {
        Gate::forUser($actor)->authorize('approve', $employee);

        $trimmedReason = trim($reason);
        if ($trimmedReason === '') {
            throw OnboardingValidationException::withMessages(['reason' => ['Vui lòng nhập lý do từ chối hoặc yêu cầu điều chỉnh.']]);
        }

        return DB::transaction(function () use ($actor, $employee, $expectedVersion, $trimmedReason): Employee {
            $locked = Employee::query()->whereKey($employee->id)->lockForUpdate()->firstOrFail();
            $this->assertVersionMatches($locked, $expectedVersion);

            if ($locked->status !== EmployeeStatus::PendingOnboarding || $locked->onboarding_stage !== OnboardingStage::PendingApproval) {
                throw new OnboardingConflictException('Chỉ có thể từ chối hồ sơ đang ở giai đoạn chờ duyệt tiếp nhận.', 'invalid_stage_for_reject');
            }

            $fromStage = $locked->onboarding_stage;
            $locked->fill([
                'onboarding_stage' => OnboardingStage::Rejected,
                'rejection_reason' => $trimmedReason,
                'version' => $locked->version + 1,
            ])->save();

            $this->auditLogger->record(
                employee: $locked,
                actor: $actor,
                action: 'onboarding.rejected',
                fromStatus: $locked->status,
                toStatus: $locked->status,
                fromStage: $fromStage,
                toStage: OnboardingStage::Rejected,
                reason: $trimmedReason,
                metadata: ['rejected_by' => $actor->id],
            );

            return $locked->fresh(['company', 'department', 'position', 'manager', 'checklistItems', 'audits']);
        });
    }

    /**
     * HR-FR-01: approval and activation are two separate milestones.
     * Approving before `start_date` records the decision (stage `approved`) but keeps the
     * employee `pending_onboarding`, leaves `activated_at` empty and raises no handoff.
     * Activation happens only once `start_date` (the official first working day) is reached.
     */
    public function approve(User $actor, Employee $employee, int $expectedVersion, ?string $reason = null, ?CarbonImmutable $today = null): Employee
    {
        Gate::forUser($actor)->authorize('approve', $employee);

        $todayDate = DueDateCutoff::resolve($today);

        return DB::transaction(function () use ($actor, $employee, $expectedVersion, $reason, $todayDate): Employee {
            $locked = Employee::query()->whereKey($employee->id)->lockForUpdate()->firstOrFail();
            $this->assertVersionMatches($locked, $expectedVersion);

            if ($locked->status !== EmployeeStatus::PendingOnboarding || $locked->onboarding_stage !== OnboardingStage::PendingApproval) {
                throw new OnboardingConflictException('Hồ sơ không ở trạng thái chờ duyệt để kích hoạt.', 'invalid_stage_for_approve');
            }

            if ($locked->missingRequiredChecklistItems() !== []) {
                throw OnboardingValidationException::withMessages(['checklist' => ['Không thể kích hoạt vì còn hồ sơ bắt buộc chưa hoàn tất.']]);
            }

            $due = $this->isActivationDue($locked, $todayDate);

            $locked->fill([
                'onboarding_stage' => OnboardingStage::Approved,
                'approved_by' => $actor->id,
                'approved_at' => now(),
                'version' => $locked->version + 1,
            ])->save();

            $this->auditLogger->record(
                employee: $locked,
                actor: $actor,
                action: 'onboarding.approved',
                fromStatus: $locked->status,
                toStatus: $locked->status,
                fromStage: OnboardingStage::PendingApproval,
                toStage: OnboardingStage::Approved,
                reason: $reason,
                metadata: [
                    'start_date' => $locked->start_date?->toDateString(),
                    'activation_due' => $due,
                ],
            );

            if ($due) {
                return $this->activateInsideTransaction($locked, $actor, $reason);
            }

            return $locked->fresh(['company', 'department', 'position', 'manager', 'checklistItems', 'audits']);
        });
    }

    /**
     * Batch-activate approved on-boardings whose `start_date` has been reached
     * (used by the scheduler / `employees:activate-due-onboardings`).
     */
    public function activateDueOnboardings(?CarbonImmutable $asOfDate = null): int
    {
        $cutoff = DueDateCutoff::resolve($asOfDate);

        $due = Employee::query()
            ->where('status', EmployeeStatus::PendingOnboarding->value)
            ->where('onboarding_stage', OnboardingStage::Approved->value)
            ->whereNull('activated_at')
            ->whereDate('start_date', '<=', $cutoff->toDateString())
            ->orderBy('start_date')
            ->get();

        $activated = 0;
        foreach ($due as $candidate) {
            $actor = User::query()->find($candidate->approved_by ?? $candidate->created_by);
            if ($actor === null) {
                continue;
            }

            DB::transaction(function () use ($actor, $candidate, $cutoff, &$activated): void {
                $locked = Employee::query()->whereKey($candidate->id)->lockForUpdate()->first();
                if ($locked === null
                    || $locked->status !== EmployeeStatus::PendingOnboarding
                    || $locked->onboarding_stage !== OnboardingStage::Approved
                    || $locked->activated_at !== null
                    || ! $this->isActivationDue($locked, $cutoff)) {
                    return;
                }

                $this->activateInsideTransaction(
                    $locked,
                    $actor,
                    'Kích hoạt theo ngày vào làm '.$locked->start_date?->toDateString().'.'
                );
                $activated++;
            });
        }

        return $activated;
    }

    /**
     * Only call inside an open transaction that already locked the employee row.
     */
    private function activateInsideTransaction(Employee $locked, User $actor, ?string $reason): Employee
    {
        if ($locked->status !== EmployeeStatus::PendingOnboarding
            || ! $locked->status->canTransitionTo(EmployeeStatus::Active)) {
            throw new OnboardingConflictException('Chuyển trạng thái sang active không hợp lệ.', 'invalid_status_transition');
        }

        if ($locked->onboarding_stage !== OnboardingStage::Approved) {
            throw new OnboardingConflictException('Chỉ có thể kích hoạt hồ sơ đã được duyệt.', 'invalid_stage_for_activation');
        }

        if ($locked->missingRequiredChecklistItems() !== []) {
            throw OnboardingValidationException::withMessages(['checklist' => ['Không thể kích hoạt vì còn hồ sơ bắt buộc chưa hoàn tất.']]);
        }

        $fromStatus = $locked->status;
        $fromStage = $locked->onboarding_stage;
        $activationEventId = (string) Str::uuid();

        $locked->fill([
            'status' => EmployeeStatus::Active,
            'activated_at' => now(),
            'version' => $locked->version + 1,
        ])->save();

        $handoffs = $this->handoff->recordActivationHandoffs($locked, $actor, $activationEventId);

        $this->auditLogger->record(
            employee: $locked,
            actor: $actor,
            action: 'onboarding.activated',
            fromStatus: $fromStatus,
            toStatus: EmployeeStatus::Active,
            fromStage: $fromStage,
            toStage: OnboardingStage::Approved,
            reason: $reason,
            metadata: [
                'activation_event_id' => $activationEventId,
                'start_date' => $locked->start_date?->toDateString(),
                'handoff_ids' => array_map(static fn ($h): string => $h->id, $handoffs),
                'handoff_status' => 'pending',
            ],
        );

        $event = new EmployeeOnboardingActivated(
            eventId: $activationEventId,
            sourceEmployeeId: $locked->id,
            employeeCode: $locked->employee_code,
            dataVersion: $locked->version,
            actorId: $actor->id,
            effectiveDate: $locked->effective_date->toDateString(),
        );

        DB::afterCommit(static function () use ($event): void {
            event($event);
        });

        return $locked->fresh(['company', 'department', 'position', 'manager', 'checklistItems', 'handoffs', 'audits']);
    }

    private function isActivationDue(Employee $employee, CarbonImmutable $today): bool
    {
        if ($employee->start_date === null) {
            return true;
        }

        return $employee->start_date->toDateString() <= $today->toDateString();
    }

    public function uploadDocument(
        User $actor,
        Employee $employee,
        UploadedFile $file,
        DocumentType $documentType,
        bool $aiProcessingConsent = false,
        ?string $consentNote = null,
        bool $isSensitivePii = true,
    ): EmployeeDocument {
        return $this->documentService->upload($actor, $employee, $file, $documentType, $aiProcessingConsent, $consentNote, $isSensitivePii);
    }

    public function updateDocumentConsent(
        User $actor,
        Employee $employee,
        EmployeeDocument $document,
        bool $aiProcessingConsent,
        ?string $consentNote = null,
    ): EmployeeDocument {
        return $this->documentService->updateConsent($actor, $employee, $document, $aiProcessingConsent, $consentNote);
    }

    private function resolveIdempotentReplay(Employee $existing, string $incomingHash): Employee
    {
        if (! hash_equals($existing->creation_hash, $incomingHash)) {
            throw new OnboardingConflictException(
                'Idempotency key đã được sử dụng cho một hồ sơ tiếp nhận khác; không tự ghi đè.',
                'idempotency_key_conflict'
            );
        }

        return $existing->load(['company', 'department', 'position', 'manager', 'checklistItems', 'audits']);
    }

    private function assertVersionMatches(Employee $employee, int $expectedVersion): void
    {
        if ($employee->version !== $expectedVersion) {
            throw new OnboardingConflictException(
                sprintf(
                    'Hồ sơ đã bị thay đổi bởi thao tác khác (phiên bản hiện tại: %d, phiên bản gửi lên: %d). Vui lòng tải lại trước khi thao tác.',
                    $employee->version,
                    $expectedVersion
                ),
                'version_conflict'
            );
        }
    }
}
