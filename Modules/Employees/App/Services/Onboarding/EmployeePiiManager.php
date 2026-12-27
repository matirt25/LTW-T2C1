<?php

declare(strict_types=1);

namespace Modules\Employees\App\Services\Onboarding;

use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeePii;

final class EmployeePiiManager
{
    private const ALLOWED_FIELDS = [
        'national_id_number',
        'tax_code',
        'personal_email',
        'personal_phone',
        'home_address',
        'date_of_birth',
        'emergency_contact_name',
        'emergency_contact_phone',
    ];

    /**
     * @param  array<string, mixed>  $pii
     */
    public function hasValues(array $pii): bool
    {
        foreach ($pii as $value) {
            if ($value !== null && trim((string) $value) !== '') {
                return true;
            }
        }

        return false;
    }

    /**
     * @param  array<string, mixed>  $pii
     */
    public function upsert(Employee $employee, array $pii): void
    {
        $filtered = [];
        foreach (self::ALLOWED_FIELDS as $field) {
            if (! array_key_exists($field, $pii)) {
                continue;
            }

            $value = $pii[$field];
            $filtered[$field] = ($value !== null && trim((string) $value) !== '')
                ? trim((string) $value)
                : null;
        }

        $existing = EmployeePii::query()->where('employee_id', $employee->id)->first();
        if ($existing === null) {
            EmployeePii::query()->create([
                ...$filtered,
                'employee_id' => $employee->id,
                'version' => 1,
            ]);
            return;
        }

        $existing->fill([
            ...$filtered,
            'version' => $existing->version + 1,
        ])->save();
    }
}
