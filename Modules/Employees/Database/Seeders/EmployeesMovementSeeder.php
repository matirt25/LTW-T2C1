<?php

declare(strict_types=1);

namespace Modules\Employees\Database\Seeders;

use Illuminate\Database\Seeder;
use Modules\Employees\App\Models\Company;
use Modules\Employees\App\Models\Department;
use Modules\Employees\App\Models\Position;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class EmployeesMovementSeeder extends Seeder
{
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $permissions = array_values((array) config('employees_options.permissions', []));
        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission, 'guard_name' => 'web']);
        }

        // TODO(G0): Ma trận vai trò mẫu; chủ nghiệp vụ duyệt phân quyền chính thức trước production.
        $hrSpecialist = Role::firstOrCreate(['name' => 'Employees HR Specialist', 'guard_name' => 'web']);
        $hrSpecialist->givePermissionTo([
            'employees.movements.view',
            'employees.movements.create',
            'employees.reports.history',
        ]);

        $hrApprover = Role::firstOrCreate(['name' => 'Employees Approver', 'guard_name' => 'web']);
        $hrApprover->givePermissionTo([
            'employees.movements.view',
            'employees.movements.approve',
            'employees.movements.apply',
            'employees.reports.history',
        ]);

        $retroApprover = Role::firstOrCreate(['name' => 'Employees Retroactive Approver', 'guard_name' => 'web']);
        $retroApprover->syncPermissions([
            'access Employees',
            'employees.movements.view',
            'employees.movements.approve',
            'employees.movements.approve_retroactive',
            'employees.movements.apply',
            'employees.reports.history',
        ]);

        $company = Company::query()->firstOrCreate(
            ['code' => 'ERP-HQ'],
            ['name' => 'ERP Core Corporation (Demo)', 'is_active' => true]
        );

        $productDept = Department::query()->updateOrCreate(
            ['company_id' => $company->id, 'code' => 'PROD'],
            ['name' => 'Phòng Sản phẩm & Vận hành', 'is_active' => true]
        );

        Position::query()->updateOrCreate(
            ['department_id' => $productDept->id, 'code' => 'PROD-PM'],
            ['title' => 'Quản lý Sản phẩm (PM)', 'is_approved' => true, 'is_active' => true]
        );

        Position::query()->updateOrCreate(
            ['department_id' => $productDept->id, 'code' => 'PROD-LEAD'],
            ['title' => 'Trưởng nhóm Sản phẩm', 'is_approved' => true, 'is_active' => true]
        );
    }
}
