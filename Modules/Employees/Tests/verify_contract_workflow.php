<?php

declare(strict_types=1);

// HR-MF-03 • isolated, migrated MySQL only. No real accounts or secrets.
use App\Models\User;
use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\ContractVersion;
use Modules\Employees\Database\Seeders\ContractPermissionsSeeder;
use Modules\Employees\Database\Seeders\EmployeesOnboardingSeeder;

require dirname(__DIR__, 3).'/vendor/autoload.php';
$app = require dirname(__DIR__, 3).'/bootstrap/app.php';
$app->instance('request', Request::create('/'));
$kernel = $app->make(Kernel::class);
$kernel->bootstrap();
if (!$app->environment('testing') || DB::getDatabaseName() !== 'hrcheck') {
    throw new RuntimeException('Requires APP_ENV=testing, DB_DATABASE=hrcheck.');
}
config(['cache.default'=>'array','session.driver'=>'array','permission.cache.store'=>'array']);
Storage::fake('local');
$count = 0;
function verify(bool $ok, string $case): void
{
    global $count;
    if (!$ok) {
        throw new RuntimeException("Failed: ".$case);
    }
    echo 'PASS '.(++$count).' '.$case.PHP_EOL;
}

function callHr($user, $path, $data = null, $expected = 200, $files = [], $html = false)
{
    global $kernel;
    Auth::forgetGuards();
    Auth::guard('web')->setUser($user);
    $url = ($html ? '' : '/api').'/modules/employees/contracts'.$path;
    $req = Request::create($url, $data === null ? 'GET' : 'POST', $data ?? [], [], $files,
        ['HTTP_ACCEPT' => $html ? 'text/html' : 'application/json']);
    $res = $kernel->handle($req);
    if ($res->getStatusCode() !== $expected) {
        throw new RuntimeException($url.' expected '.$expected.' got '.$res->getStatusCode().' '.($res->exception?->getMessage() ?? ''));
    }
    verify(true, $url.' '.$expected);
    return $html ? $res->getContent() : json_decode($res->getContent(), true);
}

DB::beginTransaction();
try {
    (new EmployeesOnboardingSeeder())->run();
    (new ContractPermissionsSeeder())->run();
    $dept = DB::table('emp_departments')->where('code','ENG')->first();
    $position = DB::table('emp_positions')->where('department_id',$dept->id)->value('id');
    foreach (['boss','owner','other'] as $role) {
        $uid = (string) Str::uuid();
        $user = User::create(['name'=>$role,'email'=>$uid.'@example.test','password'=>Str::random(32)]);
        $user->givePermissionTo('access Employees');
        $people[$role] = $user;
        $staff[$role] = Employee::create([
            'user_id'=>$user->id,'employee_code'=>$uid,'full_name'=>$role,'work_email'=>$user->email,
            'company_id'=>$dept->company_id,'department_id'=>$dept->id,'position_id'=>$position,
            'job_title'=>'Test','start_date'=>'2020-01-01','effective_date'=>'2020-01-01',
            'manager_id'=>$role === 'owner' ? $staff['boss']->id : null,
            'status'=>'active','onboarding_stage'=>'approved','idempotency_key'=>$uid,
            'creation_hash'=>hash('sha256',$uid),'created_by'=>$user->id,
        ]);
    }
    ['boss'=>$boss,'owner'=>$owner,'other'=>$other] = $people;
    $employee = $staff['owner']->id;
    $boss->givePermissionTo('employees.contract.approve');
    $key = fn () => (string) Str::uuid();
    $decision = fn ($v) => ['request_id'=>$key(),'version'=>$v,'reason'=>'Đã kiểm tra'];
    $boss->givePermissionTo('employees.contract.sign');
    $owner->givePermissionTo('employees.contract.create');
    DB::table('hr_contract_templates')->insert([
        'ref'=>'demo','type_code'=>'TEST','body'=>'Mẫu đã duyệt','approved'=>true,
        'required_signatures'=>2,'remind_days'=>7,
    ]);
    $payload = ['request_id'=>$key(),'employee_id'=>$employee,'template_ref'=>'demo',
        'valid_from'=>today()->subMonth()->toDateString(),'valid_to'=>today()->addDays(2)->toDateString()];
    $form = callHr($owner,'',null,200,[],true);
    verify(substr_count($form, 'placeholder="dd/mm/yyyy"') === 2 && str_contains($form, 'name="valid_from"')
        && str_contains($form, 'name="valid_to"'), 'day-first contract form');
    callHr($owner,'');
    $page = callHr($owner, '?per_page=1');
    verify($page['meta']['per_page'] === 1 && Str::isUuid($page['meta']['request_id'])
        && $page['meta']['version'] === '2.0.0', 'response metadata and page size');
    $limit = callHr($owner, '?per_page=101', null, 422);
    verify(isset($limit['error']['fields']['per_page']) && !$limit['error']['retryable']
        && Str::isUuid($limit['error']['trace_id']), 'invalid page size and error contract');
    $invalid = callHr($owner,'',[],422);
    verify(isset($invalid['error']['trace_id'], $invalid['error']['fields']['employee_id']), 'validation envelope');
    callHr($other,'',$payload,403);
    $id = callHr($owner,'',$payload)['data']['id'];
    verify(callHr($owner,'',$payload)['data']['id'] === $id,'replay draft');
    callHr($owner,'',['terms'=>'changed']+$payload,409);
    callHr($owner,"/$id",null,200,[],true);
    callHr($other,"/$id",null,403);
    callHr($owner,"/$id/submit",$decision(1));
    callHr($boss,"/$id/approve",$decision(1),409);
    callHr($owner,"/$id/approve",$decision(2),403);
    $approve = $decision(2);
    callHr($boss,"/$id/approve",$approve);
    callHr($boss,"/$id/approve",$approve);
    callHr($boss,"/$id/approve",['reason'=>'changed']+$approve,409);
    callHr($boss,"/$id",null,200,[],true);
    $pdf = "%PDF-1.4\n%%EOF";
    $files = ['document'=>UploadedFile::fake()->createWithContent('demo.pdf',$pdf)];
    callHr($boss,"/$id/sign",$decision(3)+['verified'=>1,'signatures'=>'A'],422,$files);
    callHr($boss,"/$id/sign",$decision(3)+['verified'=>1,'signatures'=>'A,B'],200,$files);
    callHr($other,"/$id/download",null,403);
    $events = DB::table('emp_integration_handoffs')->where('idempotency_key', 'like', "employees:$id:%")
        ->orderBy('source_version')->get();
    verify($events->count() === 2, 'one Sign and one Documents event despite retries');
    foreach ($events as $n => $event) {
        $body = json_decode($event->payload, true, 512, JSON_THROW_ON_ERROR);
        $payloadData = $body['payload'];
        verify($body['contract_version'] === '2.0.0' && $body['source'] === 'employees'
            && $body['target'] === ['sign','documents'][$n] && $body['event_id'] === $event->event_id
            && $body['event_type'] === ['employee.contract.approve','employee.contract.sign'][$n]
            && $body['requirement'] === 'HR-MF-03' && $event->status === 'pending' && $body['source_id'] === $id
            && !empty($body['occurred_at']) && str_ends_with((string) $body['occurred_at'], 'Z'),
            'pending document handoff matches event envelope');
        verify($payloadData['employee_id'] === $employee && $payloadData['source_version'] === $event->source_version
            && $payloadData['document_version'] === 1 && $payloadData['document_ref'] === $id
            && $payloadData['signature_status'] === ['pending_signature','active'][$n]
            && $payloadData['document_type'] === 'employment_contract'
            && $payloadData['required_permission'] === ['employees.contract.sign','employees.contract.download'][$n]
            && $payloadData['storage_ref'] === ['emp_contract_versions:', 'hr_contract_files:'][$n].$id
            && !array_intersect(['terms','document','signature_ref','signed_document_ref','signatures'], array_keys($payloadData)),
            'scoped document reference without file, terms or signature codes');
    }
    $next = ['request_id'=>$key(),'previous_version_id'=>$id,'valid_from'=>today()->addDays(3)->toDateString(),
        'valid_to'=>null]+$payload;
    $renew = callHr($owner,'',$next)['data']['id'];
    callHr($owner,"/$renew/submit",$decision(1));
    callHr($boss,"/$renew/approve",$decision(2));
    $second = "%PDF-1.4\n% version 2\n%%EOF";
    callHr($boss,"/$renew/sign",$decision(3)+['verified'=>1,'signatures'=>'C,D'],200,
        ['document'=>UploadedFile::fake()->createWithContent('renewal.pdf',$second)]);
    verify(callHr($owner,"/$renew/download",null,200,[],true)===$second,'signed renewal');
    callHr($boss,"/$renew/download",null,403);
    callHr($owner,"/$renew",null,200,[],true);
    $collision = callHr($owner,'',['request_id'=>$key()]+$payload)['data']['id'];
    callHr($owner,"/$collision/submit",$decision(1),409);
    callHr($owner,"/$collision/submit",$decision(1),302,[],true);
    verify(ContractVersion::find($collision)->version === 1, 'web overlap returns to draft without change');
    verify(callHr($owner,"/$id/download" ,null,200,[],true)===$pdf,'original file unchanged');
    verify(ContractVersion::find($renew)->version_no === 2,'second version');
    app(\Modules\Employees\App\Services\Contract\ContractWorkflow::class)->refreshDates();
    verify(ContractVersion::find($id)->reminded_at !== null,'expiry reminder');

    // HR creates the contract for an employee with no contract administration permissions.
    $web = ['request_id'=>$key(), 'employee_id'=>$staff['other']->id, 'template_ref'=>'demo',
        'valid_from'=>'29/02/2032', 'valid_to'=>'01/03/2032'];
    foreach ([['valid_from'=>'29/02/2031'], ['valid_to'=>'28/02/2032'], ['valid_to'=>'2032-03-01']] as $bad) {
        callHr($owner, '', $bad + $web, 302, [], true);
        verify(!ContractVersion::where('idempotency_key', $web['request_id'])->exists(), 'invalid web dates not stored');
    }
    callHr($owner, '', $web, 422);
    callHr($owner, '', $web, 302, [], true);
    $draft = ContractVersion::where('idempotency_key', $web['request_id'])->firstOrFail();
    verify($draft->valid_from->toDateString() === '2032-02-29' && $draft->valid_to->toDateString() === '2032-03-01',
        'web dates stored as ISO across month boundary');
    $staffList = callHr($other, '', null, 200, [], true);
    verify(!str_contains($staffList, $draft->id) && !str_contains($staffList, $id)
        && !str_contains($staffList, 'value="draft"') && !str_contains($staffList, 'value="pending_approval"'),
        'employee list and filters exclude internal contracts');
    verify(callHr($other, '?status=draft')['meta']['total'] === 0, 'draft filter cannot reveal hidden rows');
    callHr($other, "/$draft->id", null, 403);
    callHr($other, "/$draft->id", null, 403, [], true);
    callHr($other, "/$draft->id/download", null, 403);
    callHr($other, '?renew='.$draft->id, null, 403, [], true);
    callHr($other, "/$draft->id/submit", $decision(9), 403);
    verify(str_contains(callHr($owner, '', null, 200, [], true), $draft->id), 'HR still sees draft');
    callHr($owner, "/$draft->id/submit", $decision(1));
    verify(!str_contains(callHr($other, '', null, 200, [], true), $draft->id),
        'pending approval is hidden from employee list and alerts');
    verify(callHr($other, '')['meta']['total'] === 0, 'API total excludes pending approval');
    callHr($other, "/$draft->id", null, 403);
    verify(in_array('approve', callHr($boss, "/$draft->id")['data']['actions'], true), 'manager retains approval access');
    callHr($boss, "/$draft->id/approve", $decision(2));
    $pending = callHr($other, '', null, 200, [], true);
    $detail = callHr($other, "/$draft->id", null, 200, [], true);
    verify(str_contains($pending, $draft->id) && str_contains($detail, 'Chờ ký')
        && str_contains($pending, '29/02/2032 – 01/03/2032')
        && !str_contains($detail, 'Tạo bản nháp') && !str_contains($detail, 'Chờ duyệt')
        && !str_contains($pending, 'Chờ duyệt')
        && !str_contains($detail, 'Tải bản ký PDF') && str_contains($detail, today()->format('d/m/Y')),
        'employee sees pending signature and day-first audit dates before PDF is available');
    verify(callHr($other, '')['data'][0]['id'] === $draft->id, 'API starts listing at pending signature');
    verify(str_contains(callHr($owner, "/$draft->id", null, 200, [], true), 'Tạo bản nháp'),
        'HR retains complete history');
    callHr($other, "/$draft->id/download", null, 404);
    callHr($boss, "/$draft->id/sign", $decision(3)+['verified'=>1,'signatures'=>'E,F'], 200,
        ['document'=>UploadedFile::fake()->createWithContent('signed.pdf',$pdf)]);
    verify(str_contains(callHr($other, "/$draft->id", null, 200, [], true), 'Tải bản ký PDF')
        && callHr($other, "/$draft->id/download", null, 200, [], true) === $pdf, 'employee downloads signed PDF');
    $renewForm = callHr($owner, '?renew='.$draft->id, null, 200, [], true);
    verify(str_contains($renewForm, 'value="02/03/2032"'), 'next day prefilled for renewal');
    $extension = ['request_id'=>$key(), 'previous_version_id'=>$draft->id, 'valid_from'=>'02/03/2032', 'valid_to'=>''] + $web;
    callHr($owner, '', $extension, 302, [], true);
    $open = ContractVersion::where('idempotency_key',$extension['request_id'])->firstOrFail();
    verify($open->valid_to === null && $open->valid_from->toDateString() === '2032-03-02'
        && str_contains(callHr($owner, "/$open->id", null, 200, [], true), '02/03/2032 – Không thời hạn'),
        'open-ended web renewal keeps a null end date');
    verify(!str_contains(callHr($other, "/$draft->id", null, 200, [], true), $open->id),
        'draft renewal hidden from employee version history');
    callHr($other, "/$open->id", null, 403);
    callHr($owner, "/$open->id/submit", $decision(1));
    callHr($boss, "/$open->id/reject", $decision(2));
    verify(!str_contains(callHr($other, '', null, 200, [], true), $open->id)
        && !str_contains(callHr($other, "/$draft->id", null, 200, [], true), $open->id)
        && callHr($other, '')['meta']['total'] === 1, 'rejected renewal stays internal, original stays visible');
    callHr($other, "/$open->id", null, 403);
    callHr($owner, "/$open->id");
    foreach (['active','expired','terminated'] as $state) {
        DB::table('emp_contract_versions')->where('id', $draft->id)->update(['status'=>$state]);
        verify(callHr($other, "/$draft->id")['data']['status'] === $state, 'employee retains access to '.$state);
    }
    DB::table('system_modules')->where('code','Employees')->update(['enabled'=>false]);
    callHr($owner,"/$id",null,404);
    echo "OK Contract $count\n";
} catch (Throwable $e) {
    fwrite(STDERR, $e->getMessage().' at '.$e->getLine().PHP_EOL);
    $failed = true;
} finally {
    DB::rollBack();
}
exit(isset($failed) ? 1 : 0);
