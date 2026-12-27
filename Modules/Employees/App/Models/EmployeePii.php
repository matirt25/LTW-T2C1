<?php

declare(strict_types=1);

namespace Modules\Employees\App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class EmployeePii extends Model
{
    use HasUuids;

    protected $table = 'emp_employee_pii';

    public $incrementing = false;

    protected $keyType = 'string';

    protected $fillable = [
        'employee_id',
        'national_id_number',
        'tax_code',
        'personal_email',
        'personal_phone',
        'home_address',
        'date_of_birth',
        'emergency_contact_name',
        'emergency_contact_phone',
        'version',
    ];

    protected function casts(): array
    {
        return [
            'national_id_number' => 'encrypted',
            'tax_code' => 'encrypted',
            'home_address' => 'encrypted',
            'date_of_birth' => 'date',
            'version' => 'integer',
        ];
    }

    public function employee(): BelongsTo
    {
        return $this->belongsTo(Employee::class, 'employee_id');
    }
}
