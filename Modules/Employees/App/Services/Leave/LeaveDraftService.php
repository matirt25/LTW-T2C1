<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Leave;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Modules\Employees\App\Enums\LeaveStatus;
use Modules\Employees\App\Models\LeaveRequest;
use DomainException;
use DateTimeImmutable;
use DateTimeZone;

final class LeaveDraftService
{
    /**
    * Internal only. Caller authorizes the employee and resolves actor from session.
    * @param array<string, mixed> $input
    */
    public function create(int $actor, string $employee, string $key, array $input): LeaveRequest
    {
        $data = Validator::make($input, [
            'type_code' => ['required', 'string', 'max:64'],
            'starts_at' => ['required', 'date_format:Y-m-d\\TH:i:sP'],
            'ends_at' => ['required', 'date_format:Y-m-d\\TH:i:sP', 'after:starts_at'],
            'timezone' => ['required', 'timezone'],
        ])->validate();
        Validator::make(compact('employee', 'key'), [
            'employee' => ['required', 'uuid'],
            'key' => ['required', 'uuid'],
        ])->validate();
        $zone = new DateTimeZone($data['timezone']);
        foreach (['starts_at', 'ends_at'] as $field) {
            $instant = new DateTimeImmutable($data[$field]);
            if ($instant->setTimezone($zone)->format(DATE_ATOM) !== $data[$field]) {
                throw new DomainException('Offset does not match timezone.');
            }
            $data[$field] = $instant->setTimezone(new DateTimeZone('UTC'))->format('Y-m-d H:i:s');
        }
        $fingerprint = $data;
        if (($input['intent'] ?? null) === 'submit') {
            $fingerprint['intent'] = 'submit';
        }
        if (isset($input['terms']) || isset($input['request_reason'])) {
            $fingerprint['details'] = $input['terms'] ?? $input['request_reason'];
        }
        ksort($fingerprint);
        $hash = hash('sha256', json_encode([$employee, $fingerprint], JSON_THROW_ON_ERROR));

        return DB::transaction(function () use ($actor, $employee, $key, $data, $hash): LeaveRequest {
            $row = DB::table('emp_employees')->where('id', $employee)->lockForUpdate()->first();
            if (!$row) {
                throw new DomainException('Unknown employee.');
            }
            $draft = LeaveRequest::unguarded(fn () => LeaveRequest::query()->firstOrCreate(
                ['created_by' => $actor, 'idempotency_key' => $key],
                $data + [
                    'employee_id' => $employee,
                    'creation_hash' => $hash,
                    'status' => LeaveStatus::Draft,
                    'version' => 1,
                ]
            ));
            if (!hash_equals($draft->creation_hash, $hash)) {
                throw new DomainException('Request key reused with different data.');
            }

            return $draft;
        });
    }

    // Half-open UTC intervals. Adjacent requests do not conflict.
    public function overlapsApprovedLeave(LeaveRequest $draft): bool
    {
        return LeaveRequest::query()
            ->where('employee_id', $draft->employee_id)
            ->whereKeyNot($draft->getKey())
            ->whereIn('status', [LeaveStatus::Approved->value, LeaveStatus::CancellationRequested->value])
            ->where('starts_at', '<', $draft->ends_at)
            ->where('ends_at', '>', $draft->starts_at)
            ->exists();
    }
}
