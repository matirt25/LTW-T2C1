<?php

declare(strict_types=1);

/**
 * Automated Verification Suite for HR-FR-01 / HR-MF-01 / HR-AC-01 / HR-RQ-CORE-01.
 * Run inside Docker container:
 *   docker compose --profile mysql exec -T app php Modules/Employees/Tests/verify_onboarding.php
 *
 * Uses non-super-admin users to strictly verify server-side ACL/PII/Consent/Optimistic Lock/
 * Idempotency/Module-disabled/Audit/Handoff guarantees, and rolls back all test fixtures.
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
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Modules\Employees\App\DTOs\CreateOnboardingData;
use Modules\Employees\App\DTOs\UpdateOnboardingData;
use Modules\Employees\App\Enums\DocumentType;
use Modules\Employees\App\Enums\EmployeeStatus;
use Modules\Employees\App\Enums\HandoffStatus;
use Modules\Employees\App\Enums\OnboardingStage;
use Modules\Employees\App\Events\EmployeeOnboardingActivated;
use Modules\Employees\App\Exceptions\OnboardingConflictException;
use Modules\Employees\App\Models\Company;
use Modules\Employees\App\Models\Department;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\EmployeeDocument;
use Modules\Employees\App\Models\IntegrationHandoff;
use Modules\Employees\App\Models\OnboardingAudit;
use Modules\Employees\App\Models\Position;
use Modules\Employees\App\Services\Onboarding\OnboardingService;
use Modules\Employees\Database\Seeders\EmployeesOnboardingSeeder;
use Spatie\Permission\PermissionRegistrar;
use Symfony\Component\HttpKernel\Exception\HttpException;

$assertions = 0;

function hrCheck(bool $condition, string $label): void
{
    global $assertions;
    if (! $condition) {
        throw new RuntimeException('FAIL: '.$label);
    }
    $assertions++;
}

function hrExpectConflict(callable $fn, string $label): void
{
    try {
        $fn();
    } catch (OnboardingConflictException $e) {
        hrCheck($e->getStatusCode() === 409, $label.' (HTTP 409)');
        return;
    }
    throw new RuntimeException('FAIL: '.$label.' did not throw 409 conflict');
}

function hrExpectValidation(callable $fn, string $label): void
{
    try {
        $fn();
    } catch (ValidationException) {
        hrCheck(true, $label);
        return;
    }
    throw new RuntimeException('FAIL: '.$label.' did not throw validation error');
}

function hrExpectForbidden(callable $fn, string $label): void
{
    try {
        $fn();
    } catch (Illuminate\Auth\Access\AuthorizationException) {
        hrCheck(true, $label);
        return;
    } catch (HttpException $e) {
        hrCheck($e->getStatusCode() === 403, $label.' (HTTP 403)');
        return;
    }
    throw new RuntimeException('FAIL: '.$label.' did not reject with 403');
}

function hrHttpAs(?User $user, string $uri, string $method = 'GET', array $data = [], array $headers = []): Symfony\Component\HttpFoundation\Response
{
    global $kernel;
    Auth::forgetGuards();
    if ($user !== null) {
        Auth::guard('web')->setUser($user);
    }
    $server = array_merge(['HTTP_ACCEPT' => 'text/html'], $headers);
    $request = Illuminate\Http\Request::create('http://localhost'.$uri, $method, $data, [], [], $server);
    $request->setUserResolver(static fn () => $user);

    return $kernel->handle($request);
}

Http::preventStrayRequests();
Storage::fake((string) config('employees_options.document_disk', 'local'));
DB::beginTransaction();

try {
    $startDate = CarbonImmutable::parse('2027-01-05', config('app.timezone'));
    Carbon::setTestNow($startDate->subDay());
    app(PermissionRegistrar::class)->forgetCachedPermissions();
    (new EmployeesOnboardingSeeder)->run();
    SystemModule::updateOrCreate(['code' => 'Employees'], ['label' => 'Nhân sự', 'enabled' => true]);

    $tag = Str::lower(Str::random(8));

    // Create distinct non-super-admin actors to prove real RBAC/row-level ACL
    $hrUser = User::create(['name' => 'HR Specialist', 'email' => "hr-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $hrUser->givePermissionTo([
        'access Employees',
        'employees.onboarding.view',
        'employees.onboarding.create',
        'employees.onboarding.submit',
        'employees.pii.view',
        'employees.pii.manage',
        'employees.documents.download',
    ]);

    $approverUser = User::create(['name' => 'HR Approver', 'email' => "approver-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $approverUser->givePermissionTo([
        'access Employees',
        'employees.onboarding.view',
        'employees.onboarding.approve',
    ]);

    $managerUser = User::create(['name' => 'Direct Manager', 'email' => "manager-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $managerUser->givePermissionTo(['access Employees']);

    $employeeUser = User::create(['name' => 'New Hire', 'email' => "hire-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $employeeUser->givePermissionTo(['access Employees']);

    $outsiderUser = User::create(['name' => 'Other Employee', 'email' => "outsider-{$tag}@test.invalid", 'password' => Str::random(24)]);
    $outsiderUser->givePermissionTo(['access Employees']);

    $noModuleUser = User::create(['name' => 'No Module Access', 'email' => "nomod-{$tag}@test.invalid", 'password' => Str::random(24)]);

    $company = Company::query()->where('code', 'ERP-HQ')->firstOrFail();
    $department = Department::query()->where('company_id', $company->id)->where('code', 'ENG')->firstOrFail();
    $position = Position::query()->where('department_id', $department->id)->where('code', 'ENG-BE')->firstOrFail();

    /** @var OnboardingService $service */
    $service = app(OnboardingService::class);

    // Seed an active direct manager employee record linked to $managerUser
    $managerProfile = Employee::query()->create([
        'user_id' => $managerUser->id,
        'employee_code' => 'MGR-'.strtoupper($tag),
        'full_name' => 'Direct Manager Profile',
        'work_email' => "mgr-profile-{$tag}@test.invalid",
        'company_id' => $company->id,
        'department_id' => $department->id,
        'position_id' => $position->id,
        'job_title' => 'Engineering Manager',
        'start_date' => '2025-01-01',
        'effective_date' => '2025-01-01',
        'status' => EmployeeStatus::Active,
        'onboarding_stage' => OnboardingStage::Approved,
        'version' => 1,
        'idempotency_key' => 'seed-mgr-'.$tag,
        'creation_hash' => hash('sha256', 'seed-mgr-'.$tag),
        'created_by' => $hrUser->id,
    ]);

    // =========================================================================
    // TEST 1: Idempotency (HR-AC-01) — same payload + same key creates ONLY 1 employee
    // =========================================================================
    $idemKey = 'onboard-'.$tag.'-001';
    $empCode = 'EMP-'.strtoupper($tag).'-01';
    $createData = CreateOnboardingData::fromArray([
        'idempotency_key' => $idemKey,
        'employee_code' => $empCode,
        'full_name' => 'Nguyen Van A',
        'work_email' => "nva-{$tag}@test.invalid",
        'work_phone' => '0901234567',
        'company_id' => $company->id,
        'department_id' => $department->id,
        'position_id' => $position->id,
        'job_title' => 'Backend Engineer',
        'manager_id' => $managerProfile->id,
        'user_id' => $employeeUser->id,
        'start_date' => '2027-01-05',
        'effective_date' => '2027-01-05',
        'checklist' => [
            'PROFILE_VERIFIED' => true,
            'ID_DOCUMENT' => false, // Intentionally incomplete to test missing checklist
            'WORK_ASSIGNMENT' => true,
            'ACCESS_REVIEW' => false,
        ],
        'pii' => [
            'national_id_number' => '079099001234',
            'tax_code' => '8456123987',
            'personal_email' => "personal-{$tag}@test.invalid",
            'home_address' => '123 Duong So 1, TP.HCM',
        ],
    ]);

    $first = $service->create($hrUser, $createData);
    $replay = $service->create($hrUser, $createData);

    hrCheck($first->id === $replay->id, '1.1 Idempotent replay returns exact same employee');
    hrCheck(Employee::query()->where('employee_code', $empCode)->count() === 1, '1.2 Idempotent replay does not duplicate employee');
    hrCheck($first->status === EmployeeStatus::PendingOnboarding, '1.3 Initial status is pending_onboarding');
    hrCheck($first->onboarding_stage === OnboardingStage::Draft, '1.4 Initial stage is draft');
    hrCheck($first->version === 1, '1.5 Initial version is 1');

    // Reusing same idempotency key with DIFFERENT payload must fail with 409
    $tampered = CreateOnboardingData::fromArray([
        'idempotency_key' => $idemKey,
        'employee_code' => $empCode,
        'full_name' => 'Different Person',
        'work_email' => "nva-{$tag}@test.invalid",
        'company_id' => $company->id,
        'department_id' => $department->id,
        'position_id' => $position->id,
        'job_title' => 'Backend Engineer',
        'start_date' => '2027-01-05',
    ]);
    hrExpectConflict(fn () => $service->create($hrUser, $tampered), '1.6 Reusing idempotency key with different payload fails 409');

    // =========================================================================
    // TEST 2: Duplicate employee_code check & missing required checklist keeps pending_onboarding
    // =========================================================================
    $dupCodeData = CreateOnboardingData::fromArray([
        'idempotency_key' => 'onboard-'.$tag.'-dup',
        'employee_code' => strtolower($empCode), // case-insensitive duplicate check
        'full_name' => 'Duplicate Code Person',
        'work_email' => "dup-{$tag}@test.invalid",
        'company_id' => $company->id,
        'department_id' => $department->id,
        'position_id' => $position->id,
        'job_title' => 'Backend Engineer',
        'start_date' => '2027-01-05',
    ]);
    hrExpectConflict(fn () => $service->create($hrUser, $dupCodeData), '2.1 Duplicate employee_code rejected with 409');

    hrExpectValidation(
        fn () => $service->submitForApproval($hrUser, $first, 1),
        '2.2 Submitting with missing required checklist items is blocked'
    );
    $first->refresh();
    hrCheck($first->status === EmployeeStatus::PendingOnboarding && $first->onboarding_stage === OnboardingStage::Draft, '2.3 Profile remains pending_onboarding / draft when checklist incomplete');
    hrCheck(count($first->missingRequiredChecklistItems()) === 2, '2.4 Missing required checklist items are accurately reported');

    // Complete remaining checklist items
    $completed = $service->update($hrUser, $first, UpdateOnboardingData::fromArray([
        'version' => 1,
        'full_name' => $first->full_name,
        'work_email' => $first->work_email,
        'work_phone' => $first->work_phone,
        'company_id' => $company->id,
        'department_id' => $department->id,
        'position_id' => $position->id,
        'job_title' => $first->job_title,
        'manager_id' => $managerProfile->id,
        'user_id' => $employeeUser->id,
        'start_date' => '2027-01-05',
        'effective_date' => '2027-01-05',
        'reason' => 'Bo sung du ho so checklist bat buoc',
        'checklist' => [
            'PROFILE_VERIFIED' => true,
            'ID_DOCUMENT' => true,
            'WORK_ASSIGNMENT' => true,
            'ACCESS_REVIEW' => true,
        ],
    ]));
    hrCheck($completed->version === 2, '2.5 Version incremented to 2 after update');

    // =========================================================================
    // TEST 3: Optimistic Locking (409 on stale version during update/submit/approve)
    // =========================================================================
    hrExpectConflict(
        fn () => $service->update($hrUser, $completed, UpdateOnboardingData::fromArray([
            'version' => 1, // stale version!
            'full_name' => 'Stale Overwrite Attempt',
            'work_email' => $completed->work_email,
            'company_id' => $company->id,
            'department_id' => $department->id,
            'position_id' => $position->id,
            'job_title' => $completed->job_title,
            'start_date' => '2027-01-05',
        ])),
        '3.1 Stale version update rejected with 409'
    );

    // Submit for approval (v2 -> v3)
    $submitted = $service->submitForApproval($hrUser, $completed, 2, 'Ho so da day du, trinh duyet');
    hrCheck($submitted->onboarding_stage === OnboardingStage::PendingApproval && $submitted->version === 3, '3.2 Submitted moves to pending_approval at v3');

    // Reject flow keeps reason and stays pending_onboarding (v3 -> v4)
    $rejected = $service->reject($approverUser, $submitted, 3, 'Can bo sung xac nhan ngay hieu luc');
    hrCheck($rejected->onboarding_stage === OnboardingStage::Rejected && $rejected->status === EmployeeStatus::PendingOnboarding, '3.3 Reject keeps pending_onboarding');
    hrCheck($rejected->rejection_reason === 'Can bo sung xac nhan ngay hieu luc', '3.4 Rejection reason preserved');

    // Resubmit (v4 -> v5)
    $resubmitted = $service->submitForApproval($hrUser, $rejected, 4, 'Da cap nhat theo yeu cau');
    hrCheck($resubmitted->version === 5 && $resubmitted->onboarding_stage === OnboardingStage::PendingApproval, '3.5 Resubmitted at v5');

    // Concurrent approval check: Person A approves v5 -> succeeds (v6); Person B approving stale v5 -> 409!
    // HR-FR-01 (contract 2.0.0): approving before start_date records the decision only.
    hrExpectValidation(
        fn () => $service->approve($approverUser, $resubmitted, 5, today: $startDate),
        '3.5b Approval cannot advance today to start_date'
    );
    $approvedEarly = $service->approve($approverUser, $resubmitted, 5, 'Phe duyet tiep nhan chinh thuc');
    hrCheck($approvedEarly->status === EmployeeStatus::PendingOnboarding
        && $approvedEarly->onboarding_stage === OnboardingStage::Approved
        && $approvedEarly->activated_at === null
        && $approvedEarly->version === 6, '3.6 Early approval keeps pending_onboarding + approved at v6 without activated_at');
    hrCheck(IntegrationHandoff::query()->where('source_employee_id', $approvedEarly->id)->doesntExist(),
        '3.6b No access-provisioning handoff is raised before start_date');

    hrExpectConflict(
        fn () => $service->approve($approverUser, $resubmitted, 5, 'Concurrent second approve'),
        '3.7 Second concurrent approver using stale version 5 gets 409 conflict'
    );

    $firedEvents = [];
    Event::listen(EmployeeOnboardingActivated::class, static function (EmployeeOnboardingActivated $e) use (&$firedEvents): void {
        $firedEvents[] = $e;
    });

    // start_date (2027-01-05) drives activation — never earlier.
    hrExpectValidation(fn () => $service->activateDueOnboardings($startDate), '3.7a Batch rejects future cutoff');
    $command = 'employees:activate-due-onboardings';
    foreach (['', 'yesterday', '2026-02-30', '2027-1-04', '2027-01-05'] as $invalidDate) {
        hrCheck(Artisan::call($command, ['--date' => $invalidDate]) !== 0, '3.7b CLI rejects --date='.$invalidDate);
    }
    hrCheck(Artisan::call($command) === 0, '3.7c CLI defaults to today');
    $approvedEarly->refresh();
    hrCheck($approvedEarly->status === EmployeeStatus::PendingOnboarding && $approvedEarly->activated_at === null
        && $approvedEarly->version === 6
        && IntegrationHandoff::query()->where('source_employee_id', $approvedEarly->id)->doesntExist(),
        '3.7d No activation or handoff before start_date');

    Carbon::setTestNow($startDate);
    hrCheck(Artisan::call($command, ['--date' => '2027-01-04']) === 0
        && $approvedEarly->fresh()->activated_at === null, '3.7e Past cutoff excludes a profile due today');
    hrCheck(Artisan::call($command, ['--date' => '2027-01-05']) === 0, '3.7f CLI accepts start_date when due');
    $activated = $approvedEarly->fresh();
    hrCheck($activated->status === EmployeeStatus::Active && $activated->onboarding_stage === OnboardingStage::Approved
        && $activated->activated_at !== null && $activated->version === 7,
        '3.7g Activated on start_date with activated_at recorded at v7');

    // Verify pending integration handoffs (NOT mocked as confirmed)
    $handoffs = IntegrationHandoff::query()->where('source_employee_id', $activated->id)->get();
    hrCheck($handoffs->count() >= 1, '3.8 Integration handoff records created on activation');
    hrCheck($handoffs->every(static fn (IntegrationHandoff $h): bool => $h->status === HandoffStatus::Pending), '3.9 Handoffs stay pending (never mocked confirmed)');
    hrCheck($handoffs->every(static fn (IntegrationHandoff $h): bool => $h->source_version === 7
        && ($h->payload['contract_version'] ?? null) === '2.0.0'
        && ($h->payload['event_id'] ?? null) === $h->event_id
        && ($h->payload['source'] ?? null) === 'employees'
        && ($h->payload['target'] ?? null) === strtolower((string) $h->target_module)
        && ($h->payload['requirement'] ?? null) === 'HR-MF-01'
        && ($h->payload['source_id'] ?? null) === $activated->id
        && !empty($h->payload['occurred_at']) && str_ends_with((string) $h->payload['occurred_at'], 'Z')
        && ($h->payload['payload']['employee_id'] ?? null) === $activated->id
        && ($h->payload['payload']['source_version'] ?? null) === 7
        && $h->idempotency_key === 'employees:'.$activated->id.':v7:'.strtolower((string) $h->target_module).':'.$h->handoff_type),
        '3.10 Handoff carries the shared 2.0.0 envelope, UUID employee_id and source-version idempotency key');

    // =========================================================================
    // TEST 4: Consent Guardrail (HR-RQ-CORE-01) — resume without consent NOT AI-eligible
    // =========================================================================
    $resumeNoConsent = $service->uploadDocument(
        actor: $hrUser,
        employee: $activated,
        file: UploadedFile::fake()->create('cv-private.pdf', 32, 'application/pdf'),
        documentType: DocumentType::Resume,
        aiProcessingConsent: false,
        consentNote: 'Chua co dong y AI',
    );
    hrCheck($resumeNoConsent->ai_processing_consent === false && ! $resumeNoConsent->isEligibleForAiPipeline(), '4.1 Resume without consent is NOT eligible for AI pipeline');
    hrCheck(EmployeeDocument::query()->aiEligibleResumes()->whereKey($resumeNoConsent->id)->doesntExist(), '4.2 AI-eligible scope excludes resume without consent');

    // Grant explicit consent by employee self
    $resumeWithConsent = $service->updateDocumentConsent($employeeUser, $activated, $resumeNoConsent, true, 'Nhan vien xac nhan dong y');
    hrCheck($resumeWithConsent->isEligibleForAiPipeline() && $resumeWithConsent->consent_recorded_at !== null, '4.3 Resume becomes AI-eligible only after explicit recorded consent');

    // Revoke consent again
    $revoked = $service->updateDocumentConsent($employeeUser, $activated, $resumeWithConsent, false, 'Thu hoi dong y');
    hrCheck(! $revoked->isEligibleForAiPipeline(), '4.4 Revoking consent immediately removes AI eligibility');

    // =========================================================================
    // TEST 5: ACL & PII Separation (Server-side enforcement on URLs & downloads)
    // =========================================================================
    // 5.1 Self-view: employee sees own profile & own PII & can download own resume
    $selfShow = hrHttpAs($employeeUser, '/modules/employees/onboarding/'.$activated->id);
    hrCheck($selfShow->getStatusCode() === 200, '5.1 Employee can view own profile');
    hrCheck(str_contains($selfShow->getContent(), '079099001234'), '5.2 Employee can view own PII');
    $selfDownload = hrHttpAs($employeeUser, '/modules/employees/onboarding/'.$activated->id.'/documents/'.$resumeNoConsent->id.'/download');
    hrCheck($selfDownload->getStatusCode() === 200, '5.3 Employee can download own document');

    // 5.2 Direct Manager: can view direct report's work profile, CANNOT view PII or download PII resume!
    $mgrShow = hrHttpAs($managerUser, '/modules/employees/onboarding/'.$activated->id);
    hrCheck($mgrShow->getStatusCode() === 200, '5.4 Direct manager can view direct report work profile');
    hrCheck(! str_contains($mgrShow->getContent(), '079099001234'), '5.5 Direct manager does NOT see sensitive PII without employees.pii.view');
    $mgrDownload = hrHttpAs($managerUser, '/modules/employees/onboarding/'.$activated->id.'/documents/'.$resumeNoConsent->id.'/download');
    hrCheck($mgrDownload->getStatusCode() === 403, '5.6 Direct manager blocked (403) from downloading PII document without permission');

    // 5.3 Outsider employee (has access Employees, not self, not manager, not HR): blocked 403 on direct URL & download
    $outsiderShow = hrHttpAs($outsiderUser, '/modules/employees/onboarding/'.$activated->id);
    hrCheck($outsiderShow->getStatusCode() === 403, '5.7 Unrelated employee blocked (403) on direct profile URL');
    $outsiderDownload = hrHttpAs($outsiderUser, '/modules/employees/onboarding/'.$activated->id.'/documents/'.$resumeNoConsent->id.'/download');
    hrCheck($outsiderDownload->getStatusCode() === 403, '5.8 Unrelated employee blocked (403) on direct document download');

    // 5.4 User without access Employees permission blocked 403
    $noModResp = hrHttpAs($noModuleUser, '/modules/employees/onboarding');
    hrCheck($noModResp->getStatusCode() === 403, '5.9 User without module access blocked (403)');

    // 5.5 HR with PII permission sees PII and can download
    $hrShow = hrHttpAs($hrUser, '/modules/employees/onboarding/'.$activated->id);
    hrCheck($hrShow->getStatusCode() === 200 && str_contains($hrShow->getContent(), '079099001234'), '5.10 Authorized HR with employees.pii.view sees PII');

    // 5.6 Case-insensitive search works across DBMS
    $searchHits = Employee::query()->searchInsensitive(strtolower($empCode))->pluck('id')->all();
    hrCheck(in_array($activated->id, $searchHits, true), '5.11 Case-insensitive search finds employee code');

    // 5.7 Separation of duties: employee cannot self-approve even if given approve permission
    $employeeUser->givePermissionTo('employees.onboarding.approve');
    $employeeUser->refresh();
    hrExpectForbidden(fn () => $service->approve($employeeUser, $activated, $activated->version), '5.12 Employee cannot self-approve own onboarding');

    // =========================================================================
    // TEST 6: Module Disabled Check (EnsureModuleIsActive -> 404)
    // =========================================================================
    SystemModule::where('code', 'Employees')->update(['enabled' => false]);
    $disabledResp = hrHttpAs($hrUser, '/modules/employees/onboarding');
    hrCheck($disabledResp->getStatusCode() === 404, '6.1 Disabled Employees module blocks web route with 404');
    SystemModule::where('code', 'Employees')->update(['enabled' => true]);

    // =========================================================================
    // TEST 7: Audit Log Completeness & Immutability
    // =========================================================================
    $audits = OnboardingAudit::query()->where('employee_id', $activated->id)->orderBy('created_at')->get();
    $actions = $audits->pluck('action')->all();
    hrCheck(in_array('onboarding.created', $actions, true), '7.1 Audit recorded onboarding.created');
    hrCheck(in_array('onboarding.submitted', $actions, true), '7.2 Audit recorded onboarding.submitted');
    hrCheck(in_array('onboarding.rejected', $actions, true), '7.3 Audit recorded onboarding.rejected');
    hrCheck(in_array('onboarding.activated', $actions, true), '7.4 Audit recorded onboarding.activated');
    $approvalAudit = $audits->firstWhere('action', 'onboarding.approved');
    hrCheck(
        $approvalAudit !== null
        && $approvalAudit->actor_id === $approverUser->id
        && $approvalAudit->from_status === EmployeeStatus::PendingOnboarding->value
        && $approvalAudit->to_status === EmployeeStatus::PendingOnboarding->value
        && $approvalAudit->to_stage === OnboardingStage::Approved->value
        && $approvalAudit->reason === 'Phe duyet tiep nhan chinh thuc',
        '7.5 Approval audit captures actor, before/after state, and reason without early activation'
    );
    $activationAudit = $audits->firstWhere('action', 'onboarding.activated');
    hrCheck(
        $activationAudit !== null
        && $activationAudit->from_status === EmployeeStatus::PendingOnboarding->value
        && $activationAudit->to_status === EmployeeStatus::Active->value,
        '7.5b Activation audit records the pending_onboarding → active transition on start_date'
    );

    // Audit immutability guard
    $immutableBlocked = false;
    try {
        $activationAudit->update(['reason' => 'Tampered']);
    } catch (LogicException) {
        $immutableBlocked = true;
    }
    hrCheck($immutableBlocked, '7.6 Audit log rejects mutation');

    // Existing training examples route still intact
    $examplesResp = hrHttpAs($hrUser, '/modules/employees/examples');
    hrCheck($examplesResp->getStatusCode() === 200, '7.7 Existing /modules/employees/examples route still works');

    // =========================================================================
    // TEST 8: Unit Rules & JSON API Sanctum ACL / PII / Module-disabled Checks
    // =========================================================================
    $unit = new Modules\Employees\Tests\Unit\OnboardingRulesTest;
    hrCheck($unit->test_employee_status_transitions(), '8.1 Unit: status transitions');
    hrCheck($unit->test_creation_hash_is_deterministic_across_key_order(), '8.2 Unit: deterministic creation hash');
    hrCheck($unit->test_resume_requires_explicit_consent_for_ai_pipeline(), '8.3 Unit: resume consent guardrail');

    $handoffUnit = new Modules\Employees\Tests\Unit\HandoffEnvelopeRulesTest;
    hrCheck($handoffUnit->test_envelope_carries_the_shared_2_0_0_fields(), '8.3b Unit: shared 2.0.0 handoff envelope');
    hrCheck($handoffUnit->test_idempotency_key_depends_only_on_source_version_target_and_event_type(), '8.3c Unit: source-version-target-event idempotency key');
    hrCheck($handoffUnit->test_long_event_types_still_produce_a_stable_key_within_column_length(), '8.3d Unit: stable key length');

    $apiAs = static function (?User $user, string $uri, string $method = 'GET'): Symfony\Component\HttpFoundation\Response {
        global $kernel;
        Auth::forgetGuards();
        if ($user !== null) {
            Auth::guard('web')->setUser($user);
        }
        $req = Illuminate\Http\Request::create('http://localhost'.$uri, $method, [], [], [], ['HTTP_ACCEPT' => 'application/json']);
        $req->setUserResolver(static fn () => $user);
        return $kernel->handle($req);
    };

    $apiMgr = $apiAs($managerUser, '/api/modules/employees/onboarding/'.$activated->id);
    $apiMgrJson = json_decode($apiMgr->getContent(), true, 512, JSON_THROW_ON_ERROR);
    hrCheck($apiMgr->getStatusCode() === 200, '8.4 API: direct manager can fetch non-PII profile');
    hrCheck(! array_key_exists('pii', $apiMgrJson['data'] ?? []), '8.5 API: direct manager response omits PII');

    $apiSelf = $apiAs($employeeUser, '/api/modules/employees/onboarding/'.$activated->id);
    $apiSelfJson = json_decode($apiSelf->getContent(), true, 512, JSON_THROW_ON_ERROR);
    hrCheck($apiSelf->getStatusCode() === 200 && ($apiSelfJson['data']['pii']['national_id_number'] ?? null) === '079099001234', '8.6 API: employee sees own PII');

    $apiOutsider = $apiAs($outsiderUser, '/api/modules/employees/onboarding/'.$activated->id);
    hrCheck($apiOutsider->getStatusCode() === 403, '8.7 API: unrelated user blocked 403');

    SystemModule::where('code', 'Employees')->update(['enabled' => false]);
    $apiDisabled = $apiAs($hrUser, '/api/modules/employees/onboarding');
    hrCheck($apiDisabled->getStatusCode() === 404, '8.8 API: disabled Employees module returns 404');
    SystemModule::where('code', 'Employees')->update(['enabled' => true]);

    hrCheck(Http::recorded()->isEmpty(), '8.9 Zero outbound HTTP calls');

    // 8.10 API.md §1: the anti-duplication key comes from Idempotency-Key or request_id only.
    Auth::forgetGuards();
    Auth::guard('web')->setUser($hrUser);
    $storeReq = Illuminate\Http\Request::create(
        'http://localhost/api/modules/employees/onboarding',
        'POST',
        ['key' => (string) Str::uuid(), 'idempotency_key' => (string) Str::uuid()],
        [],
        [],
        ['HTTP_ACCEPT' => 'application/json']
    );
    $storeReq->setUserResolver(static fn () => $hrUser);
    $storeResp = $kernel->handle($storeReq);
    $storeJson = json_decode($storeResp->getContent(), true, 512, JSON_THROW_ON_ERROR);
    hrCheck(
        $storeResp->getStatusCode() === 422
        && isset($storeJson['error']['fields']['key'], $storeJson['error']['fields']['idempotency_key'])
        && ! empty($storeJson['error']['code']) && ! empty($storeJson['error']['trace_id'])
        && ($storeJson['error']['retryable'] ?? null) === false,
        '8.10 Body key/idempotency_key rejected with 422 in the standard error envelope'
    );

    echo "PASS: HR-FR-01 / HR-AC-01 verified ({$assertions} assertions passed; test data rolled back).".PHP_EOL;
} finally {
    Carbon::setTestNow();
    DB::rollBack();
    Auth::forgetGuards();
    app(PermissionRegistrar::class)->forgetCachedPermissions();
}
