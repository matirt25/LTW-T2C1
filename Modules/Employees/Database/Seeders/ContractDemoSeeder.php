<?php

declare(strict_types=1);

namespace Modules\Employees\Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Modules\Employees\App\Models\Employee;
use Spatie\Permission\Models\Permission;

// Opt-in only. Never call from DatabaseSeeder. Uses isolated synthetic accounts.
final class ContractDemoSeeder extends Seeder
{
    public function run(): void
    {
        if (!app()->environment('local', 'testing') || !str_ends_with(DB::getDatabaseName(), '_demo')) {
            throw new \RuntimeException('Chỉ dùng trên database demo riêng có đuôi _demo.');
        }
        $password = $this->command->secret('Mật khẩu tạm cho các tài khoản demo (ít nhất 12 ký tự)');
        if (!is_string($password) || strlen($password) < 12) {
            throw new \InvalidArgumentException('Mật khẩu quá ngắn.');
        }
        DB::transaction(function () use ($password) {
            Permission::findOrCreate('access Employees', 'web');
            (new ContractPermissionsSeeder())->run();
            $company = DB::table('emp_companies')->insertGetId(['code'=>'CONTRACT-DEMO','name'=>'Demo Contract']);
            $department = DB::table('emp_departments')->insertGetId([
                'company_id'=>$company, 'code'=>'DEMO', 'name'=>'Phòng mẫu',
            ]);
            $position = DB::table('emp_positions')->insertGetId([
                'department_id'=>$department, 'code'=>'DEMO', 'title'=>'Nhân viên mẫu', 'is_approved'=>true,
            ]);
            $manager = null;
            foreach (['manager','staff','hr'] as $role) {
                $email = $role.'.contract@example.test';
                $user = User::create(['name'=>'Demo '.$role, 'email'=>$email, 'password'=>$password]);
                $user->givePermissionTo('access Employees');
                if ($role === 'manager') {
                    $user->givePermissionTo('employees.contract.approve');
                    $user->givePermissionTo(['employees.contract.sign','employees.contract.download']);
                } elseif ($role === 'hr') {
                    $user->givePermissionTo(['employees.contract.create','employees.contract.download']);
                }
                $employee = Employee::create([
                    'user_id'=>$user->id, 'employee_code'=>'CONTRACT-'.strtoupper($role),
                    'full_name'=>$user->name, 'work_email'=>$email, 'company_id'=>$company,
                    'department_id'=>$department, 'position_id'=>$position, 'job_title'=>'Demo',
                    'manager_id'=>$manager, 'start_date'=>today(), 'effective_date'=>today(),
                    'status'=>'active', 'onboarding_stage'=>'approved', 'created_by'=>$user->id,
                    'idempotency_key'=>(string) Str::uuid(), 'creation_hash'=>hash('sha256',$email),
                ]);
                if ($role === 'manager') {
                    $manager = $employee->id;
                }
                $this->command->info($email);
            }
            DB::table('hr_contract_templates')->insert([
                'ref'=>'DEMO-V1', 'type_code'=>'DEMO', 'body'=>'Hợp đồng minh họa dùng cho kiểm thử.',
                'required_signatures'=>2, 'remind_days'=>7, 'approved'=>true,
            ]);
        });
    }
}
