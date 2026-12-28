<?php

declare(strict_types=1);

// HR-MF-04 • isolated, migrated MySQL only. No real accounts or secrets.
use App\Models\User;
use Illuminate\Contracts\Http\Kernel;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Models\LeaveRequest;
use Modules\Employees\App\Services\Leave\LeaveDays;
use Modules\Employees\Database\Seeders\LeavePermissionsSeeder;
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
    $url = ($html ? '' : '/api').'/modules/employees/leave-requests'.$path;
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
    (new LeavePermissionsSeeder())->run();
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
    $boss->givePermissionTo('employees.leave.approve');
    $key = fn () => (string) Str::uuid();
    $decision = fn ($v) => ['request_id'=>$key(),'version'=>$v,'reason'=>'Đã kiểm tra'];
    DB::table('hr_leave_policies')->insert(['type_code'=>'TEST','label'=>'Demo','approved'=>true,'deduct_minutes'=>true]);
    $balance = DB::table('hr_leave_balances')->insertGetId(['employee_id'=>$employee,
        'type_code'=>'TEST','starts_at'=>'2030-12-31 17:00:00','ends_at'=>'2031-12-31 17:00:00','remaining_minutes'=>1440]);
    DB::table('hr_leave_shifts')->insert(['employee_id'=>$employee,'starts_at'=>'2031-01-01 02:00:00',
        'ends_at'=>'2031-01-01 05:00:00','published'=>true]);
    $payload = ['request_id'=>$key(),'employee_id'=>$employee,'type_code'=>'TEST','request_reason'=>'Private',
        'timezone'=>'Asia/Ho_Chi_Minh','starts_at'=>'2031-01-01T09:00','ends_at'=>'2031-01-01T12:00'];
    $form = callHr($owner,'',null,200,[],true);
    verify(str_contains($form, '3 ngày phép') && !str_contains($form, 'phút'), 'balance shown in days');
    verify(LeaveDays::label(1920) === '4 ngày phép' && LeaveDays::label(240) === '0,5 ngày phép',
        'existing demo and fractional balances');
    verify(str_contains($form, 'name="employee_id" value="'.$employee.'"'), 'form identifies signed-in employee');
    verify(str_contains($form, 'name="start_date"') && str_contains($form, 'name="end_date"')
        && str_contains($form, 'placeholder="dd/mm/yyyy"') && !str_contains($form, 'datetime-local')
        && !str_contains($form, 'name="timezone"') && str_contains($form, '01/01/2031 – 31/12/2031'),
        'web form uses local dates and shows the inclusive balance period');
    $managerPage = callHr($boss,'',null,200,[],true);
    verify(!str_contains($managerPage, 'name="employee_id"'), 'no personal form without approval setup');
    $web = ['request_id'=>$key(), 'start_date'=>'01/01/2031', 'end_date'=>'', 'timezone'=>'UTC'] + $payload;
    callHr($boss, '', $web, 302, [], true);
    verify(!LeaveRequest::where('idempotency_key',$web['request_id'])->exists(), 'stale employee form discarded');
    foreach ([['start_date'=>'31/02/2031'], ['end_date'=>'31/12/2030'], ['start_date'=>'2031-01-01']] as $bad) {
        callHr($owner, '', $bad + $web, 302, [], true);
        verify(!LeaveRequest::where('idempotency_key',$web['request_id'])->exists(), 'invalid date range discarded');
    }
    callHr($owner, '', $web, 302, [], true);
    $day = LeaveRequest::where('idempotency_key',$web['request_id'])->firstOrFail();
    verify($day->employee_id === $employee && $day->timezone === 'Asia/Ho_Chi_Minh'
        && $day->starts_at === '2030-12-31 17:00:00' && $day->ends_at === '2031-01-01 17:00:00',
        'one day covers local midnight to midnight, ignoring client time and timezone');
    callHr($owner, '', ['end_date'=>'01/01/2031'] + $web, 302, [], true);
    verify(LeaveRequest::where('idempotency_key',$web['request_id'])->count() === 1, 'same-day replay');
    $single = callHr($owner, "/$day->id", null, 200, [], true);
    verify(str_contains($single, '01/01/2031') && !str_contains($single, '02/01/2031')
        && !str_contains($single, '00:00') && !str_contains($single, $day->timezone), 'single day label');
    $multi = ['request_id'=>$key(), 'start_date'=>'31/01/2031', 'end_date'=>'02/02/2031'] + $web;
    callHr($owner, '', $multi, 302, [], true);
    $days = LeaveRequest::where('idempotency_key',$multi['request_id'])->firstOrFail();
    verify($days->ends_at === '2031-02-02 17:00:00'
        && str_contains(callHr($owner,'',null,200,[],true), '31/01/2031 – 02/02/2031'), 'inclusive across months');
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
    callHr($owner,'',['request_reason'=>'changed']+$payload,409);
    verify(str_contains(callHr($owner,"/$id",null,200,[],true), '01/01/2031 09:00 – 12:00'), 'preserve partial-day records');
    callHr($other,"/$id",null,403);
    callHr($owner,"/$id/submit",$decision(1));
    callHr($boss,"/$id/approve",$decision(1),409);
    callHr($owner,"/$id/approve",$decision(2),403);
    DB::table('hr_leave_balances')->where('id',$balance)->update(['remaining_minutes'=>479]);
    callHr($boss,"/$id/approve",$decision(2),422);
    verify(LeaveRequest::find($id)->version === 2, 'insufficient balance rolls back');
    DB::table('hr_leave_balances')->where('id',$balance)->update(['remaining_minutes'=>1440]);
    $approve = $decision(2);
    callHr($boss,"/$id/approve",$approve);
    callHr($boss,"/$id/approve",$approve);
    callHr($boss,"/$id/approve",['reason'=>'changed']+$approve,409);
    $detail = callHr($boss,"/$id",null,200,[],true);
    verify(str_contains($detail, 'Trừ 1 ngày phép') && !str_contains($detail, 'phút'), 'debit shown in days');
    $remaining = fn () => LeaveDays::fromLedger(DB::table('hr_leave_balances')->where('id',$balance)->value('remaining_minutes'));
    $range = '/availability?'.http_build_query(['employee_id'=>$employee,
        'from'=>'2031-01-01T02:00:00+00:00','to'=>'2031-01-01T05:00:00+00:00']);
    verify(callHr($boss,$range)['data']['has_approved_leave'], 'unavailable after approval');
    callHr($other,$range,null,403);
    verify($remaining() === 2,'single debit');
    $item = LeaveRequest::find($id);
    $event = DB::table('emp_integration_handoffs')->where('event_id',$item->planning_event_id)->first();
    verify($item->shift_conflict && $event->status==='pending' && !str_contains($event->payload,'Private'),'private pending event');
    $dup = callHr($owner,'',['request_id'=>$key()]+$payload)['data']['id'];
    callHr($owner,"/$dup/submit",$decision(1),409);
    DB::table('hr_leave_shifts')->insert(['employee_id'=>$employee, 'starts_at'=>'2031-01-01 06:00:00',
        'ends_at'=>'2031-01-01 07:00:00', 'published'=>false]);
    $later = callHr($owner,'',['request_id'=>$key(),'starts_at'=>'2031-01-01T13:00','ends_at'=>'2031-01-01T14:00']+$payload)['data']['id'];
    callHr($owner,"/$later/submit",$decision(1),409);
    callHr($owner,"/$id/cancel",$decision(3));
    callHr($boss,"/$id/refund",$decision(4),422);
    $refund = $decision(4)+['reviewed'=>1];
    callHr($boss,"/$id/refund",$refund);
    callHr($boss,"/$id/refund",$refund);
    verify(!callHr($boss,$range)['data']['has_approved_leave'], 'absence released after reconciliation');
    $handoffs = DB::table('emp_integration_handoffs')->where('idempotency_key', 'like', "employees:$id:%")
        ->orderBy('source_version')->get();
    verify($handoffs->count() === 2, 'one approval and one refund event despite retries');
    foreach ($handoffs as $n => $entry) {
        $body = json_decode($entry->payload, true, 512, JSON_THROW_ON_ERROR);
        $change = $body['payload'];
        verify($body['contract_version'] === '2.0.0' && $entry->status === 'pending'
            && $body['event_id'] === $entry->event_id && $body['source'] === 'employees'
            && $body['target'] === 'planning' && $body['event_type'] === 'employee.availability.changed'
            && $body['requirement'] === 'HR-MF-04'
            && $body['source_id'] === $id && !empty($body['occurred_at'])
            && str_ends_with((string) $body['occurred_at'], 'Z'), 'Planning event envelope');
        verify($change['employee_id'] === $employee && $change['source_version'] === $entry->source_version
            && $change['availability'] === ['leave_approved','leave_cancelled'][$n]
            && $change['effective_from'] === '2031-01-01' && $change['effective_to'] === '2031-01-01'
            && $change['starts_at'] === '2031-01-01T02:00:00Z' && $change['ends_at'] === '2031-01-01T05:00:00Z'
            && $change['published_shift_conflict'] === true
            && !array_intersect(['reason','request_reason','balance_id','remaining_minutes'], array_keys($change)),
            'Planning receives effective dates as YYYY-MM-DD plus exact UTC instants and conflict without private fields');
    }
    $second = callHr($owner,'',['request_id'=>$key()]+$payload)['data']['id'];
    callHr($owner,"/$second/submit",$decision(1));
    callHr($boss,"/$second/reject",['version'=>2,'request_id'=>$key()],422);
    callHr($boss,"/$second/reject",$decision(2));
    verify(!callHr($boss,$range)['data']['has_approved_leave'], 'rejection does not reserve time');
    verify($remaining() === 3,'single refund');
    verify(str_contains(callHr($owner,"/$id",null,200,[],true), 'Hoàn 1 ngày phép'), 'refund shown in days');
    verify(DB::table('hr_leave_transactions')->where('request_id',$id)->count()===2,'ledger');
    verify(DB::table('hr_leave_shifts')->where('employee_id',$employee)->exists(),'published shift retained');
    callHr($owner,"/$day->id/submit",$decision(1));
    $approved = callHr($boss,"/$day->id/approve",$decision(2))['data'];
    verify($remaining() === 2 && $approved['charged_days'] === 1 && $approved['charged_minutes'] === 480,
        'two short shifts on one day cost exactly one day');
    $nextDay = '/availability?'.http_build_query(['employee_id'=>$employee,
        'from'=>'2031-01-02T00:00:00+07:00','to'=>'2031-01-03T00:00:00+07:00']);
    verify(!callHr($boss,$nextDay)['data']['has_approved_leave'], 'next day remains available');
    callHr($owner,"/$days->id/submit",$decision(1),422);
    verify($remaining() === 2 && $days->fresh()->version === 1, 'no scheduled days cannot debit balance');
    foreach ([
        ['2031-01-31 00:00:00','2031-01-31 10:00:00'],
        ['2031-01-31 09:00:00','2031-01-31 17:00:00'], // ends at local midnight
        ['2031-02-01 18:00:00','2031-02-01 19:00:00'], // local 02/02, no shift 01/02
    ] as [$start,$end]) {
        DB::table('hr_leave_shifts')->insert(['employee_id'=>$employee,'starts_at'=>$start,'ends_at'=>$end]);
    }
    $submitted = callHr($owner,"/$days->id/submit",$decision(1))['data'];
    verify($submitted['charged_days'] === 2 && $remaining() === 2, 'skip day off and count overlapping shifts once');
    callHr($boss,"/$days->id/approve",$decision(2));
    verify($remaining() === 0, 'exact two-day balance spent');
    DB::table('hr_leave_shifts')->insert(['employee_id'=>$employee,
        'starts_at'=>'2031-01-31 16:00:00','ends_at'=>'2031-01-31 19:00:00']);
    callHr($owner,"/$days->id/cancel",$decision(3));
    callHr($boss,"/$days->id/refund",$decision(4)+['reviewed'=>1]);
    verify($remaining() === 2, 'refund original two days despite changed schedule');
    $night = (object) ['starts_at'=>'2031-01-31 16:00:00','ends_at'=>'2031-01-31 19:00:00'];
    verify(LeaveDays::countScheduled($days, [$night]) === 2, 'overnight shift touches two local working dates');

    // A manager may act only after the employee sends the draft.
    verify(str_contains($form, 'value="submit">Gửi duyệt') && str_contains($form, 'value="draft">Lưu bản nháp'),
        'web offers separate send and save buttons');
    $managerDraft = callHr($boss, "/$dup", null, 200, [], true);
    verify(str_contains($managerDraft, 'Nhân viên chưa gửi đơn') && !str_contains($managerDraft, "/$dup/approve"),
        'manager understands why a draft cannot be approved');
    callHr($boss, "/$dup/approve", $decision(1), 403);
    callHr($boss, "/$dup/submit", $decision(1), 403);

    // Jan 1 is approved already. Three working dates need three days, only two remain.
    foreach ([2, 3, 4] as $n) {
        DB::table('hr_leave_shifts')->insert(['employee_id'=>$employee, 'starts_at'=>"2031-01-0$n 02:00:00",
            'ends_at'=>"2031-01-0$n 10:00:00", 'published'=>true]);
    }
    $blocked = ['request_id'=>$key(), 'end_date'=>'03/01/2031', 'intent'=>'submit'] + $web;
    callHr($owner, '', $blocked, 302, [], true);
    verify(!LeaveRequest::where('idempotency_key',$blocked['request_id'])->exists(), 'failed send does not leave a stray draft');
    callHr($owner, '', ['intent'=>'draft'] + $blocked, 302, [], true);
    $edit = LeaveRequest::where('idempotency_key',$blocked['request_id'])->firstOrFail();
    $preview = callHr($owner, "/$edit->id", null, 200, [], true);
    verify(str_contains($preview, 'Ngày 01/01/2031 trùng') && str_contains($preview, 'Đơn cần 3 ngày phép, số dư còn 2 ngày phép.')
        && str_contains($preview, 'name="start_date"') && str_contains($preview, 'name="end_date"'),
        'owner can see both blockers and correct the draft dates');
    $editPost = ['start_date'=>'02/01/2031','end_date'=>'03/01/2031'] + $decision(1);
    callHr($owner, "/$edit->id/submit", ['end_date'=>'04/01/2031']+$editPost, 302, [], true);
    verify($edit->fresh()->version === 1 && $edit->fresh()->starts_at === $edit->starts_at, 'failed revision keeps original draft');
    callHr($owner, "/$edit->id/submit", $editPost, 302, [], true);
    callHr($owner, "/$edit->id/submit", $editPost, 302, [], true);
    $edit->refresh();
    verify($edit->status->value === 'pending_approval' && $edit->version === 2 && $edit->charged_minutes === 960
        && $edit->starts_at === '2031-01-01 17:00:00' && $remaining() === 2, 'revise and submit once without early debit');
    $managerPending = callHr($boss, "/$edit->id", null, 200, [], true);
    verify(str_contains($managerPending, "/$edit->id/approve") && str_contains($managerPending, "/$edit->id/reject")
        && !str_contains($managerPending, 'name="start_date"'), 'manager sees approve/reject only on pending record');
    callHr($boss, "/$edit->id/approve", $decision(2), 302, [], true);
    verify($remaining() === 0 && $edit->fresh()->status->value === 'approved', 'approval debits the revised two days');
    callHr($owner, "/$edit->id/cancel", $decision(3));
    callHr($boss, "/$edit->id/refund", $decision(4)+['reviewed'=>1]);

    $direct = ['request_id'=>$key(), 'start_date'=>'04/01/2031', 'intent'=>'submit'] + $web;
    callHr($owner, '', $direct, 302, [], true);
    callHr($owner, '', $direct, 302, [], true);
    $sent = LeaveRequest::where('idempotency_key',$direct['request_id'])->firstOrFail();
    verify($sent->status->value === 'pending_approval' && $sent->approver_id === $boss->id
        && DB::table('hr_leave_audits')->where('record_id',$sent->id)->count() === 2 && $remaining() === 2,
        'direct submit and retry create one pending request with two history entries');
    $inbox = callHr($boss, '?status=pending_approval', null, 200, [], true);
    verify(str_contains($inbox, 'Gửi duyệt · Chờ duyệt') && str_contains($inbox, $sent->id), 'current pending alert');
    // A transfer changes the manager, not the user ID recorded at submission.
    $other->givePermissionTo('employees.leave.approve');
    Employee::whereKey($employee)->update(['manager_id' => $staff['other']->id]);
    verify(in_array('approve', callHr($boss, "/$sent->id")['data']['actions'], true), 'retained approver has the assigned request');
    callHr($boss, "/$dup", null, 403);
    callHr($boss, $range, null, 403);
    callHr($other, "/$sent->id/approve", $decision(2), 403);
    callHr($boss, "/$sent->id/approve", $decision(2), 302, [], true);
    verify($sent->fresh()->status->value === 'approved' && $remaining() === 1, 'direct web send can be approved');
    verify(!str_contains(callHr($boss, '?status=pending_approval', null, 200, [], true), 'Gửi duyệt · Chờ duyệt'),
        'expired approval alerts no longer mislead manager');

    // HR-FR-04: retained approver loses permission -> no new manager decision; HR reconciliation can reassign.
    callHr($owner, "/$sent->id/cancel", $decision(3));
    verify(in_array('refund', callHr($boss, "/$sent->id")['data']['actions'], true), 'retained approver handles cancellation');
    callHr($other, "/$sent->id/retain", $decision(4), 403);
    $boss->revokePermissionTo('employees.leave.approve');
    $other->givePermissionTo(['employees.leave.approve', 'employees.leave.reassign']);
    $reconcilePage = callHr($owner, "/$sent->id", null, 200, [], true);
    verify(str_contains($reconcilePage, 'Chờ HR đối soát') && !str_contains($reconcilePage, "/$sent->id/refund"),
        'unavailable retained approver reveals reconciliation instead of replacement actions');
    callHr($boss, "/$sent->id/refund", $decision(4) + ['reviewed' => 1], 403);
    callHr($other, "/$sent->id/reassign", ['request_id' => $key(), 'version' => $sent->fresh()->version,
        'reason' => 'HR đối soát người duyệt', 'approver_id' => $other->id]);
    verify($sent->fresh()->approver_id === $other->id, 'HR reassigns only an eligible retained approver');
    callHr($other, "/$sent->id/refund", $decision($sent->fresh()->version) + ['reviewed' => 1]);
    verify($sent->fresh()->status->value === 'cancelled', 'reassigned approver can finish the reconciliation');
    DB::table('system_modules')->where('code','Employees')->update(['enabled'=>false]);
    callHr($owner,"/$id",null,404);
    echo "OK Leave $count\n";
} catch (Throwable $e) {
    fwrite(STDERR, $e->getMessage().' at '.$e->getLine().PHP_EOL);
    $failed = true;
} finally {
    DB::rollBack();
}
exit(isset($failed) ? 1 : 0);
