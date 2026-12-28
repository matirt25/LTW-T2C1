<?php

declare(strict_types=1);

/**
 * Automated Verification Suite for HR-FR-02 / HR-MF-02 / HR-AC-02 / HR-RQ-CORE-02.
 * Run inside Docker container:
 *   docker compose --profile mysql exec -T app php Modules/Employees/Tests/verify_movement.php
 *
 * Strictly verifies all 7 HR-AC-02 acceptance criteria using non-super-admin accounts
 * and rolls back all test fixtures.
 */

require dirname(__DIR__, 3).'/vendor/autoload.php';
$app = require dirname(__DIR__, 3).'/bootstrap/app.php';
$app->instance('request', Illuminate\Http\Request::create('http://localhost'));
$kernel = $app->make(Illuminate\Contracts\Http\Kernel::class);
$kernel->bootstrap();
$app->instance('env', 'testing');
config(['cache.default' => 'array', 'permission.cache.store' => 'array', 'session.driver' => 'array']);

use App\Models\SystemModule;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Modules\Employees\App\DTOs\ProposeMovementData;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\HandoffStatus;
use Modules\Employees\App\Enums\MovementChangeType;
use Modules\Employees\App\Enums\MovementStatus;
use Modules\Employees\App\Enums\OnboardingStage;
use Modules\Employees\App\Exceptions\MovementConflictException;
use Modules\Employees\App\Models\Company;
use Modules\Employees\App\Models\Department;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeMovement;
use Modules\Employees\App\Models\EmployeeWorkHistory;
use Modules\Employees\App\Models\IntegrationHandoff;
use Modules\Employees\App\Models\MovementAudit;
use Modules\Employees\App\Models\Position;
use Modules\Employees\App\Services\Transfer\MovementQueryService;
use Modules\Employees\App\Services\Transfer\MovementService;
use Modules\Employees\Database\Seeders\EmployeesMovementSeeder;
use Modules\Employees\Database\Seeders\EmployeesOnboardingSeeder;
use Modules\Employees\Tests\Unit\MovementRulesTest;
use Spatie\Permission\PermissionRegistrar;
use Symfony\Component\HttpKernel\Exception\HttpException;

$assertions = 0;

function mvCheck(bool $condition, string $label): void
{
    global $assertions;
    if (! $condition) {
        throw new RuntimeException('FAIL: '.$label);
    }
    $assertions++;
}

function mvExpectConflict(callable $fn, string $label): void
{
    try {
        $fn();
    } catch (MovementConflictException $e) {
        mvCheck($e->getStatusCode() === 409, $label.' (409)');
        return;
    }
    throw new RuntimeException('FAIL: '.$label.' did not throw 409 conflict');
}

function mvExpectValidation(callable $fn, string $label): void
{
    try {
        $fn();
    } catch (ValidationException) {
        mvCheck(true, $label);
        return;
    }
    throw new RuntimeException('FAIL: '.$label.' did not throw validation error');
}

function mvExpectForbidden(callable $fn, string $label): void
{
    try {
        $fn();
    } catch (Illuminate\Auth\Access\AuthorizationException) {
        mvCheck(true, $label);
        return;
    } catch (HttpException $e) {
        mvCheck($e->getStatusCode() === 403, $label.' (403)');
        return;
    }
    throw new RuntimeException('FAIL: '.$label.' did not reject 403');
}

function mvHttpAs(?User $user, string $uri, string $accept = 'text/html'): Symfony\Component\HttpFoundation\Response
{
    global $kernel;
    Auth::forgetGuards();
    if ($user !== null) {
        Auth::guard('web')->setUser($user);
    }
    $req = Illuminate\Http\Request::create('http://localhost'.$uri, 'GET', [], [], [], ['HTTP_ACCEPT' => $accept]);
    $req->setUserResolver(static fn () => $user);

    return $kernel->handle($req);
}

Http::preventStrayRequests();
DB::beginTransaction();

try {
    $today = CarbonImmutable::parse('2026-12-25', config('app.timezone'));
    Carbon::setTestNow($today);
    app(PermissionRegistrar::class)->forgetCachedPermissions();
    (new EmployeesOnboardingSeeder)->run();
    (new EmployeesMovementSeeder)->run();
    SystemModule::updateOrCreate(['code' => 'Employees'], ['label' => 'Nhân sự', 'enabled' => true]);

    $tag = Str::lower(Str::random(8));

    // Distinct non-super-admin actors
    $hrUser = User::create(['name' => 'HR Movement Creator', 'email' => "hr-mv-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $hrUser->givePermissionTo(['access Employees', 'employees.onboarding.view', 'employees.movements.view', 'employees.movements.create', 'employees.reports.history']);

    $approverUser = User::create(['name' => 'Standard Approver', 'email' => "app-mv-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $approverUser->givePermissionTo(['access Employees', 'employees.onboarding.view', 'employees.movements.view', 'employees.movements.approve', 'employees.movements.apply']);

    $retroApproverUser = User::create(['name' => 'Retroactive Approver', 'email' => "retro-mv-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $retroApproverUser->givePermissionTo(['access Employees', 'employees.onboarding.view', 'employees.movements.view', 'employees.movements.approve', 'employees.movements.approve_retroactive', 'employees.movements.apply']);

    $employeeUser = User::create(['name' => 'Target Employee', 'email' => "emp-mv-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $employeeUser->givePermissionTo(['access Employees']);

    $outsiderUser = User::create(['name' => 'Outsider Employee', 'email' => "out-mv-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $outsiderUser->givePermissionTo(['access Employees']);

    $company = Company::query()->where('code', 'ERP-HQ')->firstOrFail();
    $engDept = Department::query()->where('company_id', $company->id)->where('code', 'ENG')->firstOrFail();
    $prodDept = Department::query()->where('company_id', $company->id)->where('code', 'PROD')->firstOrFail();
    $engPos = Position::query()->where('department_id', $engDept->id)->where('code', 'ENG-BE')->firstOrFail();
    $prodPos = Position::query()->where('department_id', $prodDept->id)->where('code', 'PROD-PM')->firstOrFail();
    $prodLeadPos = Position::query()->where('department_id', $prodDept->id)->where('code', 'PROD-LEAD')->firstOrFail();

    // Seed active managers and target employee starting 2026-01-01 in ENG
    $oldManager = Employee::query()->create([
        'employee_code' => 'MGR-OLD-'.strtoupper($tag),
        'full_name' => 'Old Engineering Manager',
        'work_email' => "mgr-old-{$tag}@test.invalid",
        'company_id' => $company->id,
        'department_id' => $engDept->id,
        'position_id' => $engPos->id,
        'job_title' => 'Engineering Manager',
        'start_date' => '2025-01-01',
        'effective_date' => '2025-01-01',
        'status' => EmployeeStatus::Active,
        'onboarding_stage' => OnboardingStage::Approved,
        'version' => 1,
        'idempotency_key' => 'seed-mgr-old-'.$tag,
        'creation_hash' => hash('sha256', 'seed-mgr-old-'.$tag),
        'created_by' => $hrUser->id,
    ]);

    $newManager = Employee::query()->create([
        'employee_code' => 'MGR-NEW-'.strtoupper($tag),
        'full_name' => 'New Product Director',
        'work_email' => "mgr-new-{$tag}@test.invalid",
        'company_id' => $company->id,
        'department_id' => $prodDept->id,
        'position_id' => $prodLeadPos->id,
        'job_title' => 'Product Director',
        'start_date' => '2025-01-01',
        'effective_date' => '2025-01-01',
        'status' => EmployeeStatus::Active,
        'onboarding_stage' => OnboardingStage::Approved,
        'version' => 1,
        'idempotency_key' => 'seed-mgr-new-'.$tag,
        'creation_hash' => hash('sha256', 'seed-mgr-new-'.$tag),
        'created_by' => $hrUser->id,
    ]);

    $employee = Employee::query()->create([
        'user_id' => $employeeUser->id,
        'employee_code' => 'EMP-MV-'.strtoupper($tag),
        'full_name' => 'Tran Thi B',
        'work_email' => "ttb-{$tag}@test.invalid",
        'company_id' => $company->id,
        'department_id' => $engDept->id,
        'position_id' => $engPos->id,
        'job_title' => 'Backend Engineer',
        'manager_id' => $oldManager->id,
        'start_date' => '2026-01-01',
        'effective_date' => '2026-01-01',
        'status' => EmployeeStatus::Active,
        'onboarding_stage' => OnboardingStage::Approved,
        'version' => 1,
        'idempotency_key' => 'seed-emp-mv-'.$tag,
        'creation_hash' => hash('sha256', 'seed-emp-mv-'.$tag),
        'created_by' => $hrUser->id,
    ]);

    /** @var MovementService $service */
    $service = app(MovementService::class);
    /** @var MovementQueryService $queries */
    $queries = app(MovementQueryService::class);

    // =========================================================================
    // TEST 1: Effective today movement + Historical `as_of_date` report (HR-AC-02)
    // =========================================================================
    $idem1 = 'mov-'.$tag.'-today';
    $dataToday = ProposeMovementData::fromArray([
        'idempotency_key' => $idem1,
        'employee_id' => $employee->id,
        'change_type' => MovementChangeType::DepartmentTransfer->value,
        'target_company_id' => $company->id,
        'target_department_id' => $prodDept->id,
        'target_position_id' => $prodPos->id,
        'target_job_title' => 'Product Manager',
        'target_manager_id' => $newManager->id,
        'effective_date' => '2026-12-25',
        'reason' => 'Dieu chuyen sang phong San pham theo quyet dinh Q4',
        'reference_basis' => 'QD-2026-NS-099',
    ]);

    $mov1 = $service->propose($hrUser, $dataToday, $today);
    $mov1Replay = $service->propose($hrUser, $dataToday, $today);
    mvCheck($mov1->id === $mov1Replay->id, '1.1 Idempotent propose returns exact same movement');
    mvCheck(EmployeeMovement::query()->where('employee_id', $employee->id)->count() === 1, '1.2 Idempotent propose creates only 1 movement');
    mvCheck($mov1->is_retroactive === false && $mov1->status === MovementStatus::Proposed, '1.3 Today movement is non-retroactive & proposed');

    // Reusing key with different payload -> 409
    mvExpectConflict(fn () => $service->propose($hrUser, ProposeMovementData::fromArray([
        'idempotency_key' => $idem1,
        'employee_id' => $employee->id,
        'change_type' => MovementChangeType::Promotion->value,
        'target_company_id' => $company->id,
        'target_department_id' => $prodDept->id,
        'target_position_id' => $prodPos->id,
        'target_job_title' => 'Different Title',
        'effective_date' => '2026-12-25',
        'reason' => 'Tampered payload',
    ]), $today), '1.4 Idempotency key reuse with different payload throws 409');

    // Approve & apply (effective today)
    $applied1 = $service->approve($approverUser, $mov1, 1, 'Dong y dieu chuyen', null, $today);
    mvCheck($applied1->status === MovementStatus::Applied, '1.5 Movement effective today transitions to applied');
    mvCheck($employee->fresh()->department_id === $prodDept->id && $employee->fresh()->job_title === 'Product Manager', '1.6 Current profile reflects new department & title');
    mvCheck(EmployeeWorkHistory::query()->where('employee_id', $employee->id)->count() === 2, '1.7 Timeline contains baseline onboarding slice + applied movement slice');

    // Concurrent second approval using stale version 1 -> 409
    mvExpectConflict(fn () => $service->approve($approverUser, $mov1, 1, 'Concurrent approve', null, $today), '1.8 Concurrent approval on stale version fails 409');

    // HR-AC-02: Report at PAST date (2026-06-15) MUST return OLD ENG structure & OLD manager!
    $pastReport = $queries->historicalStructureReport($hrUser, '2026-06-15', $employee->id);
    mvCheck(count($pastReport['records']) === 1, '1.9 Historical report returns record for past date');
    mvCheck(
        $pastReport['records'][0]['department_code'] === 'ENG'
        && $pastReport['records'][0]['job_title'] === 'Backend Engineer'
        && $pastReport['records'][0]['manager_id'] === $oldManager->id
        && $pastReport['records'][0]['valid_to'] === '2026-12-24',
        '1.10 Past date (2026-06-15) returns original ENG department, Backend Engineer title, old manager, and closed valid_to'
    );

    // Report on/after effective_date (2026-12-25) returns NEW PROD structure & NEW manager
    $newReport = $queries->historicalStructureReport($hrUser, '2026-12-25', $employee->id);
    mvCheck(
        $newReport['records'][0]['department_code'] === 'PROD'
        && $newReport['records'][0]['job_title'] === 'Product Manager'
        && $newReport['records'][0]['manager_id'] === $newManager->id,
        '1.11 Effective date (2026-12-25) returns new PROD department, Product Manager title, and new manager'
    );

    // Planning handoff recorded as `pending` in `emp_integration_handoffs`
    $planningHandoffs = IntegrationHandoff::query()
        ->where('source_employee_id', $employee->id)
        ->where('target_module', 'planning')
        ->where('handoff_type', 'organization_movement_sync')
        ->get();
    mvCheck($planningHandoffs->count() === 1, '1.12 Planning movement handoff recorded once');
    $planningPayload = $planningHandoffs->first()->payload;
    mvCheck(
        $planningHandoffs->first()->status === HandoffStatus::Pending
        && ($planningPayload['payload']['effective_date'] ?? null) === '2026-12-25',
        '1.13 Planning handoff stays pending (never mocked confirmed) with effective_date & version'
    );
    mvCheck(
        ($planningPayload['contract_version'] ?? null) === '2.0.0'
        && ($planningPayload['event_id'] ?? null) === $planningHandoffs->first()->event_id
        && ($planningPayload['source'] ?? null) === 'employees'
        && ($planningPayload['target'] ?? null) === 'planning'
        && ($planningPayload['event_type'] ?? null) === 'organization_movement_sync'
        && ($planningPayload['requirement'] ?? null) === 'HR-MF-02'
        && ($planningPayload['source_id'] ?? null) === $mov1->id
        && ! empty($planningPayload['occurred_at']) && str_ends_with((string) $planningPayload['occurred_at'], 'Z')
        && ($planningPayload['payload']['employee_id'] ?? null) === $employee->id
        && ($planningPayload['payload']['source_version'] ?? null) === $planningHandoffs->first()->source_version
        && $planningHandoffs->first()->idempotency_key === 'employees:'.$mov1->id.':v'.$planningHandoffs->first()->source_version.':planning:organization_movement_sync',
        '1.14 Planning handoff carries the shared 2.0.0 envelope and source-version idempotency key'
    );

    // =========================================================================
    // TEST 2: Future-dated movement MUST NOT apply before effective_date (HR-RQ-CORE-02)
    // =========================================================================
    $futureMov = $service->propose($hrUser, ProposeMovementData::fromArray([
        'idempotency_key' => 'mov-'.$tag.'-future',
        'employee_id' => $employee->id,
        'change_type' => MovementChangeType::Promotion->value,
        'target_company_id' => $company->id,
        'target_department_id' => $prodDept->id,
        'target_position_id' => $prodLeadPos->id,
        'target_job_title' => 'Head of Product',
        'target_manager_id' => $newManager->id,
        'effective_date' => '2027-02-01',
        'reason' => 'Bo nhiem truong nhom tu 01/02/2027',
    ]), $today);

    $effectiveDate = CarbonImmutable::parse('2027-02-01', config('app.timezone'));
    mvExpectValidation(
        fn () => $service->approve($approverUser, $futureMov, 1, today: $effectiveDate),
        '2.0 Approval cannot advance today to effective_date'
    );
    $approvedFuture = $service->approve($approverUser, $futureMov, 1, 'Duyet bo nhiem tuong lai', null, $today);
    mvCheck($approvedFuture->status === MovementStatus::Approved, '2.1 Future movement stays approved (not applied early)');
    mvCheck($employee->fresh()->job_title === 'Product Manager', '2.2 Employee current job_title unchanged before future effective_date');

    // Attempting to apply before effective_date fails 409
    mvExpectConflict(fn () => $service->applyDueMovement($approverUser, $approvedFuture, 2, $today), '2.3 Applying future movement early blocked with 409');

    // Overlapping effective_date on same future date (2027-02-01) -> blocked 409!
    mvExpectConflict(fn () => $service->propose($hrUser, ProposeMovementData::fromArray([
        'idempotency_key' => 'mov-'.$tag.'-overlap',
        'employee_id' => $employee->id,
        'change_type' => MovementChangeType::PositionChange->value,
        'target_company_id' => $company->id,
        'target_department_id' => $engDept->id,
        'target_position_id' => $engPos->id,
        'target_job_title' => 'Staff Engineer',
        'effective_date' => '2027-02-01',
        'reason' => 'Chong lan ngay hieu luc',
    ]), $today), '3.1 Overlapping effective_date rejected with 409');

    mvExpectValidation(
        fn () => $service->applyDueMovement($approverUser, $approvedFuture, 2, $effectiveDate),
        '2.3a Single apply rejects future cutoff'
    );
    mvExpectValidation(fn () => $service->applyAllDueMovements($effectiveDate), '2.3b Batch rejects future cutoff');
    $command = 'employees:apply-due-movements';
    foreach (['', 'yesterday', '2026-02-30', '2026-1-04', '2027-02-01'] as $invalidDate) {
        mvCheck(Artisan::call($command, ['--date' => $invalidDate]) !== 0, '2.3c CLI rejects --date='.$invalidDate);
    }
    mvCheck(Artisan::call($command) === 0, '2.3d CLI defaults to today');
    mvCheck($approvedFuture->fresh()->status === MovementStatus::Approved
        && $employee->fresh()->job_title === 'Product Manager'
        && IntegrationHandoff::query()->where('source_employee_id', $employee->id)->where('target_module', 'planning')->count() === 1,
        '2.3e No application, profile change or new Planning handoff before effective_date');

    // Scheduler/CLI command applies future movement once date reaches 2027-02-01
    $today = $effectiveDate;
    Carbon::setTestNow($today);
    mvCheck(Artisan::call($command, ['--date' => '2027-01-31']) === 0
        && $approvedFuture->fresh()->status === MovementStatus::Approved, '2.3f Past cutoff excludes a movement due today');
    $exitCode = Artisan::call($command, ['--date' => '2027-02-01']);
    mvCheck($exitCode === 0, '2.4 CLI employees:apply-due-movements exits 0');
    mvCheck($approvedFuture->fresh()->status === MovementStatus::Applied, '2.5 Future movement transitions to applied on cutoff date');
    mvCheck($employee->fresh()->job_title === 'Head of Product', '2.6 Employee current job_title updated after cutoff date');
    mvCheck($queries->historicalStructureReport($hrUser, '2027-01-15', $employee->id)['records'][0]['job_title'] === 'Product Manager', '2.7 Querying 2027-01-15 still returns Product Manager');
    mvCheck($queries->historicalStructureReport($hrUser, '2027-02-01', $employee->id)['records'][0]['job_title'] === 'Head of Product', '2.8 Querying 2027-02-01 returns Head of Product');

    // =========================================================================
    // TEST 4: Retroactive movement requires separate permission & reconciliation
    // =========================================================================
    $retroMov = $service->propose($hrUser, ProposeMovementData::fromArray([
        'idempotency_key' => 'mov-'.$tag.'-retro',
        'employee_id' => $employee->id,
        'change_type' => MovementChangeType::WorkProfileAdjustment->value,
        'target_company_id' => $company->id,
        'target_department_id' => $engDept->id,
        'target_position_id' => $engPos->id,
        'target_job_title' => 'Senior Backend Engineer',
        'target_manager_id' => $oldManager->id,
        'effective_date' => '2026-07-01', // Past date between 2026-01-01 and 2026-12-25!
        'reason' => 'Cap nhat hoi to thang chuc giua nam 2026',
    ]), $today);
    mvCheck($retroMov->is_retroactive === true, '4.1 Past effective_date flagged as is_retroactive=true');

    // Standard approver WITHOUT approve_retroactive is forbidden (403)
    mvExpectForbidden(
        fn () => $service->approve($approverUser, $retroMov, 1, 'Try approve', 'Doi soat xong', $today),
        '4.2 Standard approver blocked (403) from approving retroactive movement'
    );

    // Retroactive approver WITHOUT reconciliation_note is rejected (422)
    mvExpectValidation(
        fn () => $service->approve($retroApproverUser, $retroMov, 1, 'Duyet hoi to', '', $today),
        '4.3 Retroactive approval without reconciliation note blocked (422)'
    );

    // Retroactive approver WITH reconciliation note succeeds and inserts cleanly into past timeline WITHOUT overwriting current 2027 profile!
    $appliedRetro = $service->approve($retroApproverUser, $retroMov, 1, 'Duyet hoi to', 'Da doi soat cong/luong va Planning ky T7-T12/2026', $today);
    mvCheck($appliedRetro->status === MovementStatus::Applied && $appliedRetro->retroactive_reconciled === true, '4.4 Retroactive movement approved & applied with reconciliation');
    mvCheck($employee->fresh()->job_title === 'Head of Product', '4.5 Retroactive insertion did NOT overwrite newer 2027 current profile');
    mvCheck($queries->historicalStructureReport($hrUser, '2026-05-01', $employee->id)['records'][0]['job_title'] === 'Backend Engineer', '4.6 Timeline before retro date (2026-05-01) preserved as Backend Engineer');
    mvCheck($queries->historicalStructureReport($hrUser, '2026-08-01', $employee->id)['records'][0]['job_title'] === 'Senior Backend Engineer', '4.7 Timeline during retro slice (2026-08-01) returns Senior Backend Engineer');
    mvCheck($queries->historicalStructureReport($hrUser, '2026-12-25', $employee->id)['records'][0]['job_title'] === 'Product Manager', '4.8 Timeline after retro slice (2026-12-25) preserved as Product Manager');

    // =========================================================================
    // TEST 5 & 6: Rejection with parent linkage, ACL (403), Audit immutability, API
    // =========================================================================
    $rejectable = $service->propose($hrUser, ProposeMovementData::fromArray([
        'idempotency_key' => 'mov-'.$tag.'-rej',
        'employee_id' => $employee->id,
        'change_type' => MovementChangeType::DepartmentTransfer->value,
        'target_company_id' => $company->id,
        'target_department_id' => $engDept->id,
        'target_position_id' => $engPos->id,
        'target_job_title' => 'Principal Engineer',
        'effective_date' => '2027-06-01',
        'reason' => 'De nghi chuyen ve ENG',
    ]), $today);
    $rejected = $service->reject($approverUser, $rejectable, 1, 'Chua co xac nhan ban giao du an');
    mvCheck($rejected->status === MovementStatus::Rejected && $rejected->decision_reason === 'Chua co xac nhan ban giao du an', '5.1 Rejection preserves reason');

    // Adjusted re-proposal linked to rejected original via parent_movement_id
    $adjusted = $service->propose($hrUser, ProposeMovementData::fromArray([
        'idempotency_key' => 'mov-'.$tag.'-adj',
        'employee_id' => $employee->id,
        'parent_movement_id' => $rejected->id,
        'change_type' => MovementChangeType::DepartmentTransfer->value,
        'target_company_id' => $company->id,
        'target_department_id' => $engDept->id,
        'target_position_id' => $engPos->id,
        'target_job_title' => 'Principal Engineer',
        'effective_date' => '2027-07-01',
        'reason' => 'Dieu chinh ngay hieu luc sau khi ban giao xong',
    ]), $today);
    mvCheck($adjusted->parent_movement_id === $rejected->id, '5.2 Adjusted movement preserves link to original rejected movement');

    // Separation of duties: employee cannot approve own movement
    $employeeUser->givePermissionTo('employees.movements.approve');
    $employeeUser->refresh();
    mvExpectForbidden(fn () => $service->approve($employeeUser, $adjusted, 1, 'Self approve', null, $today), '6.1 Employee blocked from self-approving own movement');

    // HTTP & API ACL checks
    mvCheck(mvHttpAs($employeeUser, '/modules/employees/transfers/'.$mov1->id)->getStatusCode() === 200, '6.2 Employee can view own movement');
    mvCheck(mvHttpAs($outsiderUser, '/modules/employees/transfers/'.$mov1->id)->getStatusCode() === 403, '6.3 Unrelated user blocked (403) on direct movement URL');
    mvCheck(mvHttpAs($outsiderUser, '/modules/employees/reports/history?as_of_date=2026-06-15&employee_id='.$employee->id)->getStatusCode() === 403, '6.4 Unrelated user blocked (403) on direct history report URL');

    $apiHist = mvHttpAs($hrUser, '/api/modules/employees/reports/history?as_of_date=2026-06-15&employee_id='.$employee->id, 'application/json');
    $apiHistJson = json_decode($apiHist->getContent(), true, 512, JSON_THROW_ON_ERROR);
    mvCheck($apiHist->getStatusCode() === 200 && ($apiHistJson['data'][0]['department_code'] ?? null) === 'ENG', '6.5 API history report returns exact past structure');
    mvCheck(Str::isUuid((string) ($apiHistJson['meta']['request_id'] ?? '')) && ($apiHistJson['meta']['version'] ?? null) === '2.0.0',
        '6.5b API history report carries meta.request_id (UUID) and meta.version 2.0.0');

    // Audit immutability
    $audit = MovementAudit::query()->where('movement_id', $mov1->id)->firstOrFail();
    $auditImmutable = false;
    try {
        $audit->update(['reason' => 'Tampered']);
    } catch (LogicException) {
        $auditImmutable = true;
    }
    mvCheck($auditImmutable, '6.6 MovementAudit rejects mutation');

    // =========================================================================
    // TEST 7: Module Disabled Check (404 on Web & API) + Unit Rules
    // =========================================================================
    SystemModule::where('code', 'Employees')->update(['enabled' => false]);
    mvCheck(mvHttpAs($hrUser, '/modules/employees/transfers')->getStatusCode() === 404, '7.1 Disabled Employees module returns 404 on transfers web route');
    mvCheck(mvHttpAs($hrUser, '/modules/employees/reports/history')->getStatusCode() === 404, '7.2 Disabled Employees module returns 404 on history report web route');
    mvCheck(mvHttpAs($hrUser, '/api/modules/employees/transfers', 'application/json')->getStatusCode() === 404, '7.3 Disabled Employees module returns 404 on transfers API route');
    SystemModule::where('code', 'Employees')->update(['enabled' => true]);

    $unit = new MovementRulesTest;
    mvCheck($unit->test_movement_status_transitions(), '7.4 Unit: movement status transitions');
    mvCheck($unit->test_propose_creation_hash_is_deterministic(), '7.5 Unit: deterministic movement creation hash');
    mvCheck(Http::recorded()->isEmpty(), '7.6 Zero outbound HTTP calls');

    echo "PASS: HR-FR-02 / HR-AC-02 verified ({$assertions} assertions passed; test data rolled back).".PHP_EOL;
} finally {
    Carbon::setTestNow();
    DB::rollBack();
    Auth::forgetGuards();
    app(PermissionRegistrar::class)->forgetCachedPermissions();
}
