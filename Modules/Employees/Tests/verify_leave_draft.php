<?php

declare(strict_types=1);

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Modules\Employees\App\Services\Leave\LeaveDraftService;
use Modules\Employees\App\Models\LeaveRequest;

$loader = require getcwd().'/vendor/autoload.php';
$loader->addPsr4('Modules\\Employees\\', dirname(__DIR__), true);
$app = require getcwd().'/bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
config(['database.connections.draft_test' => [
    'driver' => 'sqlite', 'database' => ':memory:', 'foreign_key_constraints' => true,
]]);
DB::setDefaultConnection('draft_test');
if (DB::connection()->getDatabaseName() !== ':memory:') {
    throw new RuntimeException('Expected isolated SQLite.');
}
Schema::create('users', fn ($t) => $t->id());
Schema::create('emp_employees', fn ($t) => $t->uuid('id')->primary());
$migration = require dirname(__DIR__).'/Database/Migrations/2026_12_25_000005_create_emp_leave_requests_table.php';
$migration->up();
DB::table('users')->insert(['id' => 1]);
$id = (string) Str::uuid();
$other = (string) Str::uuid();
DB::table('emp_employees')->insert([['id' => $id], ['id' => $other]]);
$svc = new LeaveDraftService();
$key = (string) Str::uuid();
$input = [
    'type_code' => 'TEST',
    'status' => 'approved',
    'starts_at' => '2027-01-01T09:00:00+07:00',
    'ends_at' => '2027-01-01T12:00:00+07:00',
    'timezone' => 'Asia/Ho_Chi_Minh',
];

function checkDraft(bool $ok, string $case): void
{
    if (!$ok) {
        throw new RuntimeException($case);
    }
    echo "PASS $case\n";
}

function expectFailure(callable $call, string $case): void
{
    try {
        $call();
    } catch (DomainException|ValidationException) {
        echo "PASS $case\n";
        return;
    }
    throw new RuntimeException($case);
}

$first = $svc->create(1, $id, $key, $input);
checkDraft($first->refresh()->status->value === 'draft', 'ignore client status');
checkDraft($svc->create(1, $id, $key, $input)->is($first), 'retry');
expectFailure(fn () => $svc->create(1, $id, $key, ['type_code' => 'X'] + $input), 'key conflict');
$create = fn ($changes) => $svc->create(1, $id, (string) Str::uuid(), $changes + $input);
expectFailure(fn () => $create(['ends_at' => '2027-01-01T09:00:00+07:00']), 'invalid range');
checkDraft(LeaveRequest::count() === 1, 'no duplicate writes');
checkDraft($first->starts_at === '2027-01-01 02:00:00', 'UTC');
expectFailure(fn () => $create(['timezone' => 'UTC']), 'invalid offset');
$first->status = 'approved';
$first->save();
checkDraft($svc->overlapsApprovedLeave($create([])), 'approved conflict');
$adjacent = $create(['starts_at' => $input['ends_at'], 'ends_at' => '2027-01-01T13:00:00+07:00']);
checkDraft(!$svc->overlapsApprovedLeave($adjacent), 'adjacent intervals');
$migration->down();
