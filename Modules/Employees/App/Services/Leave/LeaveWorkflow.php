<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Leave;

use App\Models\User;
use Modules\Employees\App\Services\EmployeeHandoff;
use Carbon\CarbonImmutable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Modules\Employees\App\Enums\LeaveStatus;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\LeaveRequest;
use Modules\Employees\App\Policies\LeavePolicy;

final class LeaveWorkflow
{
    public const RECONCILIATION_NOTE = 'Người duyệt ban đầu không còn active cùng công ty hoặc không còn quyền duyệt: đơn chờ HR đối soát, giữ nguyên approver_id ban đầu và không tự gán người thay thế.';

    public function __construct(private LeavePolicy $policy, private LeaveDraftService $drafts) {}

    public function create(User $actor, array $data): LeaveRequest
    {
        return DB::transaction(function () use ($actor, $data) {
            $submit = ($data['intent'] ?? 'draft') === 'submit';
            if ($submit) {
                // Keep the same lock order as decide() when creating and submitting together.
                DB::table('users')->where('id', $actor->id)->lockForUpdate()->first();
            }
            $employee = $this->policy->visible($actor, true)->whereKey($data['employee_id'])
                ->where('status', 'active')->lockForUpdate()->first() ?? abort(403);
            $data = $this->prepare($data, $employee);
            try {
                $item = $this->drafts->create($actor->id, $employee->id, $data['key'], $data);
            } catch (\DomainException $e) {
                abort(409, $e->getMessage());
            }
            if ($item->wasRecentlyCreated) {
                $this->initialize($item, $data);
                $item->save();
                $this->audit($item, $actor, 'create', null, $data);
                if ($submit) {
                    return $this->decide($actor, $item->id, 'submit', [
                        'key' => (string) Str::uuid(), 'version' => $item->version,
                    ]);
                }
            }
            return $item;
        });
    }

    public function decide(User $actor, string $id, string $action, array $data): LeaveRequest
    {

        return DB::transaction(function () use ($actor, $id, $action, $data) {
            // Serialize request keys across different records for the same actor.
            DB::table('users')->where('id', $actor->id)->lockForUpdate()->first();
            $employeeId = LeaveRequest::findOrFail($id)->employee_id;
            $employee = Employee::whereKey($employeeId)->lockForUpdate()->firstOrFail();
            $item = $this->policy->visibleRequests($actor)->whereKey($id)->lockForUpdate()->first() ?? abort(403);
            $item->setRelation('employee', $employee);
            $fingerprint = $data;
            $fingerprint['version'] = (int) $data['version'];

            ksort($fingerprint);
            $data['hash'] = hash('sha256', json_encode([$action, $id, $fingerprint], JSON_THROW_ON_ERROR));
            $prior = DB::table('hr_leave_audits')->where('actor_id', $actor->id)
                ->where('request_id', $data['key'])->lockForUpdate()->first();
            if ($prior) {
                abort_unless($prior->request_hash === $data['hash'], 409, 'Mã yêu cầu đã được sử dụng.');
                return $item;
            }
            abort_if($item->version !== (int) $data['version'], 409, 'Hồ sơ đã thay đổi. Hãy tải lại.');
            abort_unless(in_array($action, $this->policy->actions($actor, $item), true)
                && $action !== 'renew', 403);
            $before = $item->status->value;
            $note = null;
            if ($action === 'submit' && isset($data['starts_at'])) {
                $start = CarbonImmutable::parse($data['starts_at'])->utc()->toDateTimeString();
                $end = CarbonImmutable::parse($data['ends_at'])->utc()->toDateTimeString();
                if ($start !== $item->starts_at || $end !== $item->ends_at) {
                    $data['reason'] = 'Đã sửa khoảng nghỉ trước khi gửi. Khoảng cũ từ '
                        .CarbonImmutable::parse($item->starts_at, 'UTC')->setTimezone($item->timezone)->format('d/m/Y')
                        .' đến '.CarbonImmutable::parse($item->ends_at, 'UTC')->subSecond()->setTimezone($item->timezone)->format('d/m/Y').'.';
                    $item->starts_at = $start;
                    $item->ends_at = $end;
                    $item->timezone = $data['timezone'];
                }
            }
            $this->transition($item, $action, $data, $actor, $note);
            $item->version++;
            if (in_array($action, ['approve','refund'], true)) {
                $this->handoff($item, $actor, $action);
            }
            $item->save();
            $this->audit($item, $actor, $action, $before, $data, $note);
            return $item;
        });
    }

    private function prepare(array $data, Employee $employee): array
    {
        foreach (['starts_at', 'ends_at'] as $field) {
            if (preg_match('/^\d{4}-\d\d-\d\dT\d\d:\d\d$/D', $data[$field])) {
                $date = \DateTimeImmutable::createFromFormat('!Y-m-d\\TH:i', $data[$field], new \DateTimeZone($data['timezone']));
                abort_unless($date && $date->format('Y-m-d\\TH:i') === $data[$field], 422, 'Mốc giờ không hợp lệ.');
                $data[$field] = $date->format(DATE_ATOM);
            }
        }
        abort_unless(DB::table('hr_leave_policies')->where('type_code', $data['type_code'])
            ->where('approved', true)->exists(), 422, 'Loại nghỉ chưa được duyệt.');
        return $data;
    }

    private function initialize(LeaveRequest $item, array $data): void
    {
        $item->request_reason = $data['request_reason'];
    }

    private function transition(LeaveRequest $item, string $action, array $data, User $actor, ?string &$note = null): void
    {
        $note = null;
        if ($action === 'submit') {
            // HR-FR-04: assign the approver once; never reassign a retained approver to the current manager.
            if ($item->approver_id === null) {
                $manager = $this->managerApprover($item);
                abort_unless($manager !== null, 422, 'Chưa có quản lý đủ quyền duyệt.');
                $item->approver_id = $manager->id;
            } elseif ($this->approverUnavailable($item)) {
                $note = self::RECONCILIATION_NOTE;
            }
            $this->checkEligibility($item);
        }
        if (in_array($action, ['approve', 'reject', 'refund', 'retain'], true)) {
            // Only the retained approver may decide while still eligible; no silent replacement.
            abort_unless($item->approver_id !== null && (int) $item->approver_id === (int) $actor->id, 403);
            abort_unless($this->approverStillEligible($item, (int) $actor->id), 403);
        }
        if ($action === 'approve') {
            $this->checkEligibility($item);
            $this->adjust($item, -$item->charged_minutes, $action, $data['key']);
        }
        if ($action === 'reassign') {
            abort_unless($this->approverUnavailable($item), 409, 'Chỉ chỉ định người duyệt khi người duyệt gốc không còn đủ thẩm quyền.');
            $newId = (int) ($data['approver_id'] ?? 0);
            $employee = Employee::query()->whereKey($item->employee_id)->first();
            abort_if($newId <= 0 || $employee === null || (int) $employee->user_id === $newId, 422, 'Người duyệt mới không hợp lệ.');
            $profile = Employee::query()->where('user_id', $newId)->where('status', 'active')
                ->where('company_id', $employee->company_id)->first();
            abort_unless($profile?->user && $profile->user->can('access Employees')
                && $profile->user->can('employees.leave.approve'), 422, 'Người duyệt mới không đủ quyền.');
            $item->approver_id = $newId;
            $note = 'HR đã chỉ định lại người duyệt hợp lệ cho đơn này.';
        }
        if ($action === 'refund') {
            abort_unless(!empty($data['reviewed']), 422, 'Cần xác nhận đối soát.');
            $debit = DB::table('hr_leave_transactions')->where('request_id', $item->id)
                ->where('reason_code', 'approve')->first();
            abort_unless($debit && $debit->balance_id == $item->balance_id, 409, 'Thiếu giao dịch gốc.');
            $status = DB::table('emp_integration_handoffs')->where('event_id', $item->planning_event_id)
                ->lockForUpdate()->value('status');
            abort_unless($status !== null, 409, 'Thiếu sự kiện lịch gốc.');
            $this->adjust($item, -$debit->delta, $action, $data['key']);
        }
        $item->status = match ($action) {
            'submit' => LeaveStatus::PendingApproval,
            'approve', 'retain' => LeaveStatus::Approved,
            'reject' => LeaveStatus::Rejected,
            'cancel' => LeaveStatus::CancellationRequested,
            'refund', 'withdraw' => LeaveStatus::Cancelled,
            'reassign' => $item->status,
        };
    }

    private function checkEligibility(LeaveRequest $item): void
    {
        $check = $this->inspect($item, true);
        abort_if($check['issues'] !== [], $check['conflict'] ? 409 : 422, implode(' ', $check['issues']));
        $item->shift_conflict = $check['published'];
        $item->balance_id = $check['balanceId'];
        $item->charged_minutes = LeaveDays::toLedger($check['charge']);
    }

    public function preview(LeaveRequest $item): array
    {
        return $this->inspect($item, false);
    }

    private function inspect(LeaveRequest $item, bool $lock): array
    {
        $issues = [];
        $policy = DB::table('hr_leave_policies')->where('type_code', $item->type_code)
            ->where('approved', true)->when($lock, fn ($q) => $q->lockForUpdate())->first();
        if (!$policy) {
            $issues[] = 'Chưa có chính sách nghỉ.';
        }
        // A second partial request for the same day must not debit it again.
        [$first, $end] = LeaveDays::bounds($item);
        $overlap = LeaveRequest::where('employee_id', $item->employee_id)->whereKeyNot($item->id)
            ->whereIn('status', ['pending_approval','approved','cancellation_requested'])
            ->where('starts_at', '<', $end)->where('ends_at', '>', $first)
            ->orderBy('starts_at')->when($lock, fn ($q) => $q->lockForUpdate())->first();
        $conflict = $overlap !== null;
        if ($overlap) {
            $date = CarbonImmutable::parse(max($first, $overlap->starts_at), 'UTC')
                ->setTimezone(config('app.timezone'))->format('d/m/Y');
            $issues[] = "Ngày $date trùng với đơn đã gửi hoặc đã duyệt.";
        }

        $shifts = DB::table('hr_leave_shifts')->where('employee_id', $item->employee_id)
            ->where('starts_at', '<', $item->ends_at)->where('ends_at', '>', $item->starts_at)
            ->orderBy('starts_at')->when($lock, fn ($q) => $q->lockForUpdate())->get();
        $days = LeaveDays::countScheduled($item, $shifts);
        if ($days === 0) {
            $issues[] = 'Không có ca làm việc trong khoảng nghỉ đã chọn.';
        }
        $published = $shifts->contains(fn ($shift) => (bool) $shift->published);
        $balances = DB::table('hr_leave_balances')->where('employee_id', $item->employee_id)
            ->where('type_code', $item->type_code)->where('starts_at', '<=', $item->starts_at)
            ->where('ends_at', '>=', $item->ends_at)->when($lock, fn ($q) => $q->lockForUpdate())->get();
        $balanceId = $balances->first()?->id;
        $charge = $policy?->deduct_minutes ? $days : 0;
        if ($balances->count() !== 1) {
            $issues[] = 'Cần đúng một kỳ phép cho khoảng đã chọn.';
        } elseif ($balances->first()->remaining_minutes < LeaveDays::toLedger($charge)) {
            $issues[] = "Đơn cần $charge ngày phép, số dư còn ".LeaveDays::label($balances->first()->remaining_minutes).'.';
        }
        return compact('issues', 'charge', 'balanceId', 'published', 'conflict');
    }

    private function adjust(LeaveRequest $item, int $delta, string $action, string $key): void
    {
        $query = DB::table('hr_leave_balances')->where('id', $item->balance_id)
            ->where('employee_id', $item->employee_id)->where('type_code', $item->type_code);
        $balance = $query->lockForUpdate()->first();
        abort_unless($balance && $balance->remaining_minutes + $delta >= 0, 409, 'Kiểm tra lại số dư.');
        $query->update(['remaining_minutes' => $balance->remaining_minutes + $delta, 'version' => $balance->version + 1]);
        DB::table('hr_leave_transactions')->insert([
            'idempotency_key' => $key, 'balance_id' => $balance->id, 'delta' => $delta,
            'request_id' => $item->id, 'reason_code' => $action, 'created_at' => now(),
        ]);
    }

    private function audit(LeaveRequest $item, ?User $actor, string $action, ?string $before, array $data, ?string $note = null): void
    {
        $reason = trim((string) ($data['reason'] ?? ''));
        if ($note !== null) {
            $reason = trim($reason.' '.$note);
        }
        DB::table('hr_leave_audits')->insert([
            'record_id' => $item->id, 'actor_id' => $actor?->id, 'action' => $action,
            'before_status' => $before, 'after_status' => $item->status->value,
            'request_id' => $data['key'] ?? null, 'request_hash' => $data['hash'] ?? null,
            'reason' => $reason !== '' ? $reason : null, 'version' => $item->version, 'created_at' => now(),
            'notify_user_id' => in_array($action, ['submit','cancel','reassign'], true) ? $item->approver_id : $item->employee->user_id,
        ]);
    }

    /**
     * Current manager that is allowed to approve this request, if any.
     */
    private function managerApprover(LeaveRequest $item): ?User
    {
        $manager = Employee::whereKey($item->employee->manager_id)->where('status', 'active')
            ->where('company_id', $item->employee->company_id)->first()?->user;

        return $this->eligibleApprover($item, $manager);
    }

    private function eligibleApprover(LeaveRequest $item, ?User $user): ?User
    {
        if ($user === null || (int) $user->id === (int) $item->employee->user_id) {
            return null;
        }

        return $user->can('access Employees') && $user->can('employees.leave.approve') ? $user : null;
    }

    /**
     * HR-FR-04: the retained approver must still be active in the same company and hold the approval permission.
     * Reads the source rows directly so partial eager-loads (list endpoints) cannot change the answer.
     */
    private function approverStillEligible(LeaveRequest $item, int $userId): bool
    {
        $employee = Employee::query()->whereKey($item->employee_id)->first();
        if ($employee === null || (int) $employee->user_id === $userId) {
            return false;
        }

        $profile = Employee::query()->where('user_id', $userId)->where('status', 'active')
            ->where('company_id', $employee->company_id)->first();
        if ($profile === null || $profile->user === null) {
            return false;
        }

        return $profile->user->can('access Employees') && $profile->user->can('employees.leave.approve');
    }

    private function approverUnavailable(LeaveRequest $item): bool
    {
        return $item->approver_id !== null && ! $this->approverStillEligible($item, (int) $item->approver_id);
    }

    /**
     * Exposed for API/UI: non-null while a pending/cancellation request waits for HR reconciliation.
     */
    public function approverReconciliationNote(LeaveRequest $item): ?string
    {
        if (! in_array($item->status->value, ['pending_approval', 'cancellation_requested'], true)) {
            return null;
        }

        return $this->approverUnavailable($item) ? self::RECONCILIATION_NOTE : null;
    }

    private function handoff(LeaveRequest $item, User $actor, string $action): void
    {
        $startsAt = CarbonImmutable::parse($item->starts_at, 'UTC');
        $endsAt = CarbonImmutable::parse($item->ends_at, 'UTC');
        $zone = $item->timezone !== '' ? $item->timezone : (string) config('app.timezone');
        $item->planning_event_id = EmployeeHandoff::queue($item, $actor, 'HR-MF-04', 'Planning', 'employee.availability.changed', [
            // HR-MF-04: effective dates as YYYY-MM-DD (inclusive, employee timezone) plus ISO-8601 UTC instants.
            'effective_from' => $startsAt->setTimezone($zone)->toDateString(),
            'effective_to' => $endsAt->subSecond()->setTimezone($zone)->toDateString(),
            'starts_at' => $startsAt->format('Y-m-d\TH:i:s\Z'),
            'ends_at' => $endsAt->format('Y-m-d\TH:i:s\Z'),
            'availability' => $action === 'approve' ? 'leave_approved' : 'leave_cancelled',
            'published_shift_conflict' => (bool) $item->shift_conflict,
        ]);
    }
}
