<?php

declare(strict_types=1);

namespace Modules\Employees\Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

final class LeavePermissionsSeeder extends Seeder
{
    public function run(): void
    {
        // Assignment to real staff requires an approved role matrix.
        foreach (['approve', 'reassign'] as $action) {
            Permission::findOrCreate('employees.leave.'.$action, 'web');
        }
    }
}
