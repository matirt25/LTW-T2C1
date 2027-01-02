<?php

declare(strict_types=1);

// HR-FR-01…04 • isolated, migrated MySQL only. Verifies employees:migrate-handoffs dry-run/apply.
use App\Models\User;
use Illuminate\Contracts\Console\Kernel as ConsoleKernel;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Modules\Employees\App\Models\Employee;
use Modules\Employees\App\Services\EmployeeHandoff;
use Modules\Employees\Database\Seeders\EmployeesOnboardingSeeder;

require dirname(__DIR__, 3).'/vendor/autoload.php';
$app = require dirname(__DIR__, 3).'/bootstrap/app.php';
$app->make(ConsoleKernel::class)->bootstrap();
if (!$app->environment('testing') || DB::getDatabaseName() !== 'hrcheck') {
    throw new RuntimeException('Requires APP_ENV=testing, DB_DATABASE=hrcheck.');
}
$count = 0;
function verifyMigration(bool $ok, string $case): void
{
    global $count;
    if (!$ok) {
        throw new RuntimeException('Failed: '.$case);
    }
    echo 'PASS '.(++$count).' '.$case.PHP_EOL;
}

DB::beginTransaction();
try {
    (new EmployeesOnboardingSeeder())->run();
    $dept = DB::table('emp_departments')->where('code', 'ENG')->first();
    $position = DB::table('emp_positions')->where('department_id', $dept->id)->value('id');
    $uid = (string) Str::uuid();
    $user = User::create(['name' => 'migration', 'email' => $uid.'@example.test', 'password' => Str::random(32)]);
    $user->givePermissionTo('access Employees');
    $employee = Employee::create([
        'user_id' => $user->id, 'employee_code' => 'MIG-'.strtoupper(substr($uid, 0, 8)),
        'full_name' => 'Migration Probe', 'work_email' => $user->email,
        'company_id' => $dept->company_id, 'department_id' => $dept->id, 'position_id' => $position,
        'job_title' => 'Test', 'start_date' => '2020-01-01', 'effective_date' => '2020-01-01',
        'manager_id' => null, 'status' => 'active', 'onboarding_stage' => 'approved',
        'idempotency_key' => $uid, 'creation_hash' => hash('sha256', $uid), 'created_by' => $user->id,
    ]);
    $sourceId = (string) Str::uuid();
    $legacyEvent = (string) Str::uuid();
    $confirmedEvent = (string) Str::uuid();
    $currentEvent = (string) Str::uuid();
    $base = [
        'source_employee_id' => $employee->id, 'source_version' => 2, 'requested_by' => $user->id,
        'status' => 'pending', 'status_reason' => 'legacy', 'confirmed_at' => null,
        'created_at' => '2026-12-25 03:20:00', 'updated_at' => '2026-12-25 03:20:00',
    ];
    DB::table('emp_integration_handoffs')->insert([
        $base + [
            'id' => (string) Str::uuid(), 'event_id' => $legacyEvent, 'target_module' => 'Planning',
            'handoff_type' => 'employee.availability.changed', 'idempotency_key' => 'legacy:'.$sourceId,
            'payload' => json_encode([
                'source_id' => $sourceId, 'source_employee_id' => $employee->id, 'data_version' => 2,
                'effective_from' => '2031-01-01T02:00:00Z', 'effective_to' => '2031-01-01T05:00:00Z',
                'availability' => 'leave_approved',
            ], JSON_THROW_ON_ERROR),
        ],
        array_merge($base, [
            'id' => (string) Str::uuid(), 'event_id' => $confirmedEvent, 'target_module' => 'Planning',
            'handoff_type' => 'employee.availability.changed', 'idempotency_key' => 'legacy-confirmed:'.$sourceId,
            'status' => 'confirmed', 'confirmed_at' => '2026-12-25 04:00:00',
            'payload' => json_encode(['legacy' => true], JSON_THROW_ON_ERROR),
        ]),
    ]);
    $currentSourceId = (string) Str::uuid();
    $addLeave = static function (string $id, string $zone) use ($employee, $user): void {
        DB::table('emp_leave_requests')->insert([
            'id' => $id, 'employee_id' => $employee->id, 'created_by' => $user->id,
            'type_code' => 'TEST', 'timezone' => $zone,
            'starts_at' => '2031-01-01 02:00:00', 'ends_at' => '2031-01-01 05:00:00',
            'idempotency_key' => (string) Str::uuid(), 'creation_hash' => hash('sha256', $id),
        ]);
    };
    $addLeave($sourceId, 'Asia/Ho_Chi_Minh');
    $addLeave($currentSourceId, 'Asia/Ho_Chi_Minh');
    $currentEnvelope = EmployeeHandoff::envelope(
        eventId: $currentEvent, target: 'Planning', eventType: 'employee.availability.changed',
        occurredAt: '2026-12-25T03:20:00Z', requirement: 'HR-MF-04', sourceId: $currentSourceId,
        payload: ['employee_id' => $employee->id, 'source_version' => 2, 'availability' => 'leave_approved'],
    );
    DB::table('emp_integration_handoffs')->insert($base + [
        'id' => (string) Str::uuid(), 'event_id' => $currentEvent, 'target_module' => 'planning',
        'handoff_type' => 'employee.availability.changed',
        'idempotency_key' => EmployeeHandoff::idempotencyKey($currentSourceId, 2, 'planning', 'employee.availability.changed'),
        'payload' => json_encode($currentEnvelope, JSON_THROW_ON_ERROR),
    ]);

    verifyMigration(Artisan::call('employees:migrate-handoffs') === 0, 'dry-run succeeds');
    verifyMigration(str_contains(Artisan::output(), 'Dry run'), 'default is dry-run');
    $before = DB::table('emp_integration_handoffs')->where('event_id', $legacyEvent)->first();
    verifyMigration(json_decode($before->payload, true)['source_employee_id'] === $employee->id,
        'dry-run does not modify the legacy payload');

    verifyMigration(Artisan::call('employees:migrate-handoffs', ['--apply' => true]) === 0, 'apply succeeds');
    $legacy = DB::table('emp_integration_handoffs')->where('event_id', $legacyEvent)->first();
    $payload = json_decode($legacy->payload, true, 512, JSON_THROW_ON_ERROR);
    verifyMigration($legacy->event_id === $legacyEvent && $payload['contract_version'] === '2.0.0'
        && $legacy->target_module === 'planning'
        && $legacy->idempotency_key === EmployeeHandoff::idempotencyKey($sourceId, 2, 'planning', 'employee.availability.changed')
        && $payload['requirement'] === 'HR-MF-04'
        && $payload['payload']['employee_id'] === $employee->id
        && $payload['payload']['source_version'] === 2
        && $payload['payload']['effective_from'] === '2031-01-01'
        && $payload['payload']['effective_to'] === '2031-01-01'
        && $payload['payload']['starts_at'] === '2031-01-01T02:00:00Z',
        'legacy row converts to 2.0.0 while preserving event_id and adding stable dates');

    $confirmed = DB::table('emp_integration_handoffs')->where('event_id', $confirmedEvent)->first();
    verifyMigration($confirmed->status === 'confirmed'
        && json_decode($confirmed->payload, true) === ['legacy' => true],
        'confirmed history is never modified');

    $current = DB::table('emp_integration_handoffs')->where('event_id', $currentEvent)->first();
    // MySQL JSON columns can reorder object keys.
    verifyMigration(json_decode($current->payload, true) == $currentEnvelope,
        'already-current row is skipped idempotently');

    verifyMigration(Artisan::call('employees:migrate-handoffs', ['--apply' => true]) === 0, 'second apply succeeds');
    $again = DB::table('emp_integration_handoffs')->where('event_id', $legacyEvent)->value('payload');
    verifyMigration(json_decode($again, true) === $payload, 'second apply is a no-op');
    foreach ([
        ['Asia/Ho_Chi_Minh', '2030-12-31T17:00:00Z', '2031-01-01T17:00:00Z', '2031-01-01', '2031-01-01'],
        ['Asia/Ho_Chi_Minh', '2031-01-30T17:00:00Z', '2031-02-02T17:00:00Z', '2031-01-31', '2031-02-02'],
        ['America/New_York', '2031-01-01T05:00:00Z', '2031-01-02T05:00:00Z', '2031-01-01', '2031-01-01'],
        ['Invalid/Zone', '2030-12-31T17:00:00Z', '2031-01-01T17:00:00Z', null, null],
        [null, '2030-12-31T17:00:00Z', '2031-01-01T17:00:00Z', null, null],
    ] as [$zone, $start, $end, $from, $to]) {
        $id = (string) Str::uuid();
        if ($zone !== null) {
            $addLeave($id, $zone);
        }
        $event = (string) Str::uuid();
        $legacyBody = EmployeeHandoff::envelope($event, 'planning', 'employee.availability.changed',
            '2026-12-25T03:20:00Z', 'HR-MF-04', $id, [
                'employee_id' => $employee->id, 'source_version' => 2, 'availability' => 'leave_cancelled',
                'effective_from' => $start, 'effective_to' => $end,
            ]);
        $legacyBody['contract_version'] = '1.0.0';
        $query = DB::table('emp_integration_handoffs')->where('event_id', $event);
        $query->insert($base + [
            'id' => (string) Str::uuid(), 'event_id' => $event, 'target_module' => 'Planning',
            'handoff_type' => 'employee.availability.changed', 'idempotency_key' => 'legacy:'.$id,
            'payload' => json_encode($legacyBody, JSON_THROW_ON_ERROR),
        ]);
        $read = static fn () => json_decode($query->value('payload'), true, 512, JSON_THROW_ON_ERROR);
        verifyMigration(Artisan::call('employees:migrate-handoffs', ['--apply' => true]) === 0, 'apply '.$zone);
        if ($from === null) {
            verifyMigration($read() == $legacyBody && str_contains(Artisan::output(), 'HR-MF-04:'),
                'missing request or invalid timezone requires reconciliation');
            continue;
        }
        $correct = $read();
        $dates = $correct['payload'];
        verifyMigration($dates['effective_from'] === $from && $dates['effective_to'] === $to
            && $dates['starts_at'] === $start && $dates['ends_at'] === $end
            && $correct['event_id'] === $event, 'local inclusive dates, unchanged instants '.$zone);
        $wrong = $correct;
        $wrong['payload']['effective_from'] = '2030-01-01';
        $query->update(['payload' => json_encode($wrong, JSON_THROW_ON_ERROR)]);
        verifyMigration(Artisan::call('employees:migrate-handoffs', ['--apply' => true]) === 0
            && $read() == $correct, 'repair pending v2 '.$zone);
    }
    // One convertible row and one collision with the already-current envelope.
    foreach ([(string) Str::uuid(), $currentSourceId] as $candidate) {
        if ($candidate !== $currentSourceId) {
            $addLeave($candidate, 'Asia/Ho_Chi_Minh');
        }
        $copy = (array) $before;
        $copy['id'] = (string) Str::uuid();
        $copy['event_id'] = (string) Str::uuid();
        $copy['idempotency_key'] = 'legacy:'.$candidate;
        $inner = json_decode($before->payload, true, 512, JSON_THROW_ON_ERROR);
        $inner['source_id'] = $candidate;
        $copy['payload'] = json_encode($inner, JSON_THROW_ON_ERROR);
        DB::table('emp_integration_handoffs')->insert($copy);
    }
    $snapshot = static fn () => DB::table('emp_integration_handoffs')
        ->where('source_employee_id', $employee->id)->orderBy('id')->get()->toJson();
    $original = $snapshot();
    foreach ([[], ['--apply' => true, '--limit' => 1]] as $options) {
        verifyMigration(Artisan::call('employees:migrate-handoffs', $options) === 1
            && str_contains(Artisan::output(), 'Xung đột idempotency_key'), 'collision detected');
        verifyMigration($snapshot() === $original, 'collision prevents all writes');
    }
    echo 'OK HandoffMigration '.$count.PHP_EOL;
} catch (Throwable $e) {
    fwrite(STDERR, $e->getMessage().' at '.$e->getLine().PHP_EOL);
    $failed = true;
} finally {
    DB::rollBack();
}
exit(isset($failed) ? 1 : 0);
