<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Contract;

use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Modules\Employees\App\Enums\ContractStatus;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\ContractVersion;
use Modules\Employees\App\Policies\ContractPolicy;

final class ContractWorkflow
{
    private ?string $pendingFile = null;

    public function __construct(private ContractPolicy $policy, private ContractDraftService $drafts) {}

    public function create(User $actor, array $data): ContractVersion
    {
        return DB::transaction(function () use ($actor, $data) {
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
            }
            return $item;
        });
    }

    public function decide(User $actor, string $id, string $action, array $data): ContractVersion
    {
        $this->pendingFile = null;
        try {
            return $this->apply($actor, $id, $action, $data);
        } catch (\Throwable $e) {
            if ($this->pendingFile !== null) {
                \Illuminate\Support\Facades\Storage::disk('local')->delete($this->pendingFile);
            }
            throw $e;
        }
    }

    private function apply(User $actor, string $id, string $action, array $data): ContractVersion
    {
        abort_unless($this->policy->canManage($actor), 403);
        return DB::transaction(function () use ($actor, $id, $action, $data) {
            // Serialize request keys across different records for the same actor.
            DB::table('users')->where('id', $actor->id)->lockForUpdate()->first();
            $employeeId = ContractVersion::findOrFail($id)->employee_id;
            $employee = $this->policy->visible($actor)->whereKey($employeeId)->lockForUpdate()->first() ?? abort(403);
            $item = ContractVersion::lockForUpdate()->findOrFail($id);
            $item->setRelation('employee', $employee);
            $fingerprint = $data;
            $fingerprint['version'] = (int) $data['version'];
            if (isset($data['document'])) {
                $fingerprint['document'] = hash_file('sha256', $data['document']->getRealPath());
            }
            ksort($fingerprint);
            $data['hash'] = hash('sha256', json_encode([$action, $id, $fingerprint], JSON_THROW_ON_ERROR));
            $prior = DB::table('hr_contract_audits')->where('actor_id', $actor->id)
                ->where('request_id', $data['key'])->lockForUpdate()->first();
            if ($prior) {
                abort_unless($prior->request_hash === $data['hash'], 409, 'Mã yêu cầu đã được sử dụng.');
                return $item;
            }
            abort_if($item->version !== (int) $data['version'], 409, 'Hồ sơ đã thay đổi. Hãy tải lại.');
            abort_unless(in_array($action, $this->policy->actions($actor, $item), true)
                && $action !== 'renew', 403);
            $before = $item->status->value;
            $this->transition($item, $action, $data, $actor);
            $item->version++;
            if (in_array($action, ['approve','sign'], true)) {
                $this->handoff($item, $actor, $action);
            }
            $item->save();
            $this->audit($item, $actor, $action, $before, $data);
            return $item;
        });
    }

    private function prepare(array $data, Employee $employee): array
    {
        $template = DB::table('hr_contract_templates')->where('ref', $data['template_ref'])
            ->where('approved', true)->lockForUpdate()->first();
        abort_unless($template && $template->required_signatures > 0, 422, 'Mẫu chưa được duyệt.');
        $data['type_code'] = $template->type_code;
        if (!empty($data['previous_version_id'])) {
            $parent = ContractVersion::where('employee_id', $employee->id)
                ->whereKey($data['previous_version_id'])->lockForUpdate()->first();
            abort_unless($parent && $parent->signed_document_ref && $parent->contract_id
                && $data['valid_from'] > $parent->valid_from->toDateString(), 422, 'Kiểm tra bản gốc và ngày gia hạn.');
        }
        return $data;
    }

    private function initialize(ContractVersion $item, array $data): void
    {
        $template = DB::table('hr_contract_templates')->where('ref', $item->template_ref)->first();
        $item->terms = trim($template->body."\n".($data['terms'] ?? ''));
        $item->required_signatures = $template->required_signatures;
        $item->remind_days = $template->remind_days;
        $item->contract_id = $item->previousVersion?->contract_id ?? $item->id;
        if ($item->previousVersion) {
            abort_if(ContractVersion::where('previous_version_id', $item->previous_version_id)
                ->whereKeyNot($item->id)->where('status', '!=', 'rejected')->exists(), 409, 'Đã có bản gia hạn.');
            DB::table('hr_contracts')->where('id', $item->contract_id)->increment('last_version');
        } else {
            DB::table('hr_contracts')->insert(['id' => $item->id, 'employee_id' => $item->employee_id, 'last_version' => 1]);
        }
        $item->version_no = DB::table('hr_contracts')->where('id', $item->contract_id)->value('last_version');
    }

    private function transition(ContractVersion $item, string $action, array $data, User $actor): void
    {
        if (!in_array($action, ['reject','withdraw'], true)) {
            abort_unless(DB::table('hr_contract_templates')->where('ref', $item->template_ref)
                ->where('approved', true)->where('required_signatures', $item->required_signatures)->exists() && $item->required_signatures > 0, 422, 'Cần mẫu hợp lệ.');
            // TODO(G0) Fail closed until an exception policy for overlaps is approved.
            abort_if(ContractVersion::where('employee_id', $item->employee_id)->whereKeyNot($item->id)
                ->whereNotIn('status', ['draft','rejected','terminated'])
                ->when($item->valid_to, fn ($q, $to) => $q->where('valid_from', '<=', $to->toDateString()))
                ->where(fn ($q) => $q->whereNull('valid_to')->orWhere('valid_to', '>=', $item->valid_from->toDateString()))
                ->lockForUpdate()->first(), 409, 'Có giao thời hạn. Cần đối soát trước khi tiếp tục.');
        }
        $item->status = match ($action) {
            'submit' => ContractStatus::PendingApproval,
            'reject', 'withdraw' => ContractStatus::Rejected,
            'approve' => ContractStatus::PendingSignature,
            'sign' => $this->recordSignedCopy($item, $data),
        };
        if ($action === 'approve') {
            $item->approved_by = $actor->id;
            $item->approval_ref = $data['key'];
        }
    }

    // Manual evidence verified by an authorized officer. Remote Sign stays pending.
    private function recordSignedCopy(ContractVersion $item, array $data): ContractStatus
    {
        $refs = array_unique(array_filter(array_map('trim', explode(',', $data['signatures']))));
        abort_unless(count($refs) >= $item->required_signatures && $item->approval_ref
            && !empty($data['verified']), 422, 'Cần xác minh đầy đủ chữ ký.');
        $content = $data['document']->get();
        abort_unless(str_starts_with($content, '%PDF-'), 422, 'Cần bản ký PDF.');
        $digest = hash('sha256', $content);
        $path = 'employees/contracts/'.Str::uuid().'.pdf';
        $disk = \Illuminate\Support\Facades\Storage::disk('local');
        abort_unless($disk->put($path, $content, 'private'), 503, 'Không lưu được tệp.');
        $this->pendingFile = $path;
        $item->signed_document_ref = $path;
        $item->signature_ref = implode(',', $refs);
        DB::table('hr_contract_files')->insert([
            'contract_id' => $item->id, 'digest' => $digest, 'signed_at' => now(),
            'signatures' => json_encode(array_values($refs), JSON_THROW_ON_ERROR),
        ]);
        return self::effectiveStatus($item);
    }

    public static function effectiveStatus(ContractVersion $item): ContractStatus
    {
        if ($item->valid_to && $item->valid_to->lt(today())) {
            return ContractStatus::Expired;
        }
        return $item->valid_from->gt(today()) ? ContractStatus::Signed : ContractStatus::Active;
    }

    public function refreshDates(): void
    {
        if (!DB::table('system_modules')->where('code', 'Employees')->value('enabled')) {
            return;
        }
        ContractVersion::whereIn('status', ['signed','active'])->eachById(function ($candidate) {
            DB::transaction(function () use ($candidate) {
                $item = ContractVersion::lockForUpdate()->findOrFail($candidate->id);
                if (!in_array($item->status->value, ['signed','active'], true)) {
                    return;
                }
                $before = $item->status->value;
                $item->status = self::effectiveStatus($item);
                $due = $item->valid_to && !$item->reminded_at && $item->status !== ContractStatus::Expired
                    && $item->valid_to->subDays($item->remind_days)->lte(today());
                if ($due) {
                    $item->reminded_at = now();
                }
                if ($due || $before !== $item->status->value) {
                    $item->version++;
                    $item->save();
                    $this->audit($item, null, $due ? 'reminder' : 'effective_date', $before, []);
                }
            });
        });
    }

    private function audit(ContractVersion $item, ?User $actor, string $action, ?string $before, array $data): void
    {
        DB::table('hr_contract_audits')->insert([
            'record_id' => $item->id, 'actor_id' => $actor?->id, 'action' => $action,
            'before_status' => $before, 'after_status' => $item->status->value,
            'request_id' => $data['key'] ?? null, 'request_hash' => $data['hash'] ?? null,
            'reason' => $data['reason'] ?? null, 'version' => $item->version, 'created_at' => now(),
            'notify_user_id' => $item->employee->user_id,
        ]);
    }

    // Transactional outbox. Consumers only see committed records and must acknowledge separately.
    private function handoff(ContractVersion $item, User $actor, string $action): void
    {
        $event = (string) Str::uuid();
        $target = $action === 'approve' ? 'Sign' : 'Documents';
        $type = 'employee.contract.'.$action;
        $payload = [
            'document_ref' => $item->id, 'document_version' => $item->version_no,
            'signature_status' => $item->status->value, 'type_code' => $item->type_code,
        ];
        DB::table('emp_integration_handoffs')->insert([
            'id' => Str::uuid(), 'event_id' => $event, 'source_employee_id' => $item->employee_id,
            'source_version' => $item->version, 'requested_by' => $actor->id, 'target_module' => $target,
            'handoff_type' => $type, 'status' => 'pending', 'status_reason' => 'Chờ đối soát với '.$target,
            'idempotency_key' => 'contract:'.$item->id.':'.$item->version,
            'payload' => json_encode([
                'contract_version' => '1.0.0', 'event_id' => $event, 'source' => 'employees',
                'target' => strtolower($target), 'event_type' => $type, 'occurred_at' => now()->toAtomString(),
                'requirement' => 'HR-MF-03', 'source_id' => $item->id,
                'payload' => $payload + ['employee_id' => $item->employee_id, 'source_version' => $item->version],
            ], JSON_THROW_ON_ERROR),
            'created_at' => now(), 'updated_at' => now(),
        ]);
    }
}
