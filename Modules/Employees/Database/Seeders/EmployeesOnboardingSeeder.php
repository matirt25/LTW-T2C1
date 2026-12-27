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

class EmployeesOnboardingSeeder extends Seeder
{
    public function run(): void
    {
        app(PermissionRegistrar::class)->forgetCachedPermissions();

        $permissions = array_values((array) config('employees_options.permissions', [
            'access Employees',
            'employees.onboarding.view',
            'employees.onboarding.create',
            'employees.onboarding.submit',
            'employees.onboarding.approve',
            'employees.pii.view',
            'employees.pii.manage',
            'employees.documents.download',
        ]));

        foreach ($permissions as $permission) {
            Permission::firstOrCreate([
                'name' => $permission,
                'guard_name' => 'web',
            ]);
        }

        // TODO(G0): Ma trận vai trò mẫu cho môi trường dev/test; chủ nghiệp vụ cần duyệt phân quyền thực tế.
        $hrSpecialist = Role::firstOrCreate(['name' => 'Employees HR Specialist', 'guard_name' => 'web']);
        $hrSpecialist->syncPermissions([
            'access Employees',
            'employees.onboarding.view',
            'employees.onboarding.create',
            'employees.onboarding.submit',
            'employees.pii.view',
            'employees.pii.manage',
            'employees.documents.download',
        ]);

        $hrApprover = Role::firstOrCreate(['name' => 'Employees Approver', 'guard_name' => 'web']);
        $hrApprover->syncPermissions([
            'access Employees',
            'employees.onboarding.view',
            'employees.onboarding.approve',
        ]);

        $employeeSelf = Role::firstOrCreate(['name' => 'Employees Self', 'guard_name' => 'web']);
        $employeeSelf->syncPermissions([
            'access Employees',
        ]);

        // Demo organization structure (non-PII) for onboarding workflow.
        $company = Company::query()->updateOrCreate(
            ['code' => 'ERP-HQ'],
            ['name' => 'ERP Core Corporation (Demo)', 'is_active' => true]
        );

        $engDept = Department::query()->updateOrCreate(
            ['company_id' => $company->id, 'code' => 'ENG'],
            ['name' => 'Phòng Kỹ thuật Phần mềm', 'is_active' => true]
        );

        $hrDept = Department::query()->updateOrCreate(
            ['company_id' => $company->id, 'code' => 'HR'],
            ['name' => 'Phòng Nhân sự', 'is_active' => true]
        );

        Position::query()->updateOrCreate(
            ['department_id' => $engDept->id, 'code' => 'ENG-BE'],
            ['title' => 'Kỹ sư Backend Laravel', 'is_approved' => true, 'is_active' => true]
        );

        Position::query()->updateOrCreate(
            ['department_id' => $engDept->id, 'code' => 'ENG-QA'],
            ['title' => 'Kỹ sư Kiểm thử (QA)', 'is_approved' => true, 'is_active' => true]
        );

        Position::query()->updateOrCreate(
            ['department_id' => $hrDept->id, 'code' => 'HR-SPEC'],
            ['title' => 'Chuyên viên Nhân sự', 'is_approved' => true, 'is_active' => true]
        );
    }
}
