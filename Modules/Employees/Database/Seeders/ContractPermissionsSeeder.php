<?php

declare(strict_types=1);

namespace Modules\Employees\Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

final class ContractPermissionsSeeder extends Seeder
{
    public function run(): void
    {
        // Assignment to real staff requires an approved role matrix.
        foreach (['create','approve','sign','download'] as $action) {
            Permission::findOrCreate('employees.contract.'.$action, 'web');
        }
    }
}
