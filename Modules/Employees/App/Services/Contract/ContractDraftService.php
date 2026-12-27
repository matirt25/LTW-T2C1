<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Contract;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Modules\Employees\App\Enums\ContractStatus;
use Modules\Employees\App\Models\ContractVersion;
use DomainException;

final class ContractDraftService
{
    /**
    * Internal only. Caller authorizes the employee and resolves actor from session.
    * @param array<string, mixed> $input
    */
    public function create(int $actor, string $employee, string $key, array $input): ContractVersion
    {
        $data = Validator::make($input, [
            'type_code' => ['required', 'string', 'max:64'],
            'valid_from' => ['required', 'date_format:Y-m-d'],
            'valid_to' => ['nullable', 'date_format:Y-m-d', 'after_or_equal:valid_from'],
            'template_ref' => ['required', 'string', 'max:255'],
            'previous_version_id' => ['nullable', 'uuid'],
        ])->validate();
        Validator::make(compact('employee', 'key'), [
            'employee' => ['required', 'uuid'],
            'key' => ['required', 'uuid'],
        ])->validate();
        $data['valid_to'] ??= null;
        $data['previous_version_id'] ??= null;
        $fingerprint = $data;
        if (isset($input['terms']) || isset($input['request_reason'])) {
            $fingerprint['details'] = $input['terms'] ?? $input['request_reason'];
        }
        ksort($fingerprint);
        $hash = hash('sha256', json_encode([$employee, $fingerprint], JSON_THROW_ON_ERROR));

        return DB::transaction(function () use ($actor, $employee, $key, $data, $hash): ContractVersion {
            $row = DB::table('emp_employees')->where('id', $employee)->lockForUpdate()->first();
            if (!$row) {
                throw new DomainException('Unknown employee.');
            }
            if ($data['previous_version_id'] !== null && !ContractVersion::query()
                ->whereKey($data['previous_version_id'])->where('employee_id', $employee)->exists()) {
                throw new DomainException('Invalid previous version.');
            }
            $draft = ContractVersion::unguarded(fn () => ContractVersion::query()->firstOrCreate(
                ['created_by' => $actor, 'idempotency_key' => $key],
                $data + [
                    'employee_id' => $employee,
                    'creation_hash' => $hash,
                    'status' => ContractStatus::Draft,
                    'version' => 1,
                ]
            ));
            if (!hash_equals($draft->creation_hash, $hash)) {
                throw new DomainException('Request key reused with different data.');
            }

            return $draft;
        });
    }

    // Inclusive dates. Report potential overlaps for policy review.
    public function hasPotentialOverlap(ContractVersion $draft): bool
    {
        return ContractVersion::query()
            ->where('employee_id', $draft->employee_id)
            ->whereKeyNot($draft->getKey())
            ->whereNotIn('status', [ContractStatus::Rejected->value])
            ->when($draft->valid_to, fn ($q, $end) => $q->where('valid_from', '<=', $end->toDateString()))
            ->where(fn ($q) => $q->whereNull('valid_to')
                ->orWhere('valid_to', '>=', $draft->valid_from->toDateString()))
            ->exists();
    }
}
