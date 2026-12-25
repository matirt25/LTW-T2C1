<?php

declare(strict_types=1);

use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Modules\Employees\App\Services\Contract\ContractDraftService;
use Modules\Employees\App\Models\ContractVersion;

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
$migration = require dirname(__DIR__).'/Database/Migrations/2026_12_25_000004_create_emp_contract_versions_table.php';
$migration->up();
DB::table('users')->insert(['id' => 1]);
$id = (string) Str::uuid();
$other = (string) Str::uuid();
DB::table('emp_employees')->insert([['id' => $id], ['id' => $other]]);
$svc = new ContractDraftService();
$key = (string) Str::uuid();
$input = [
    'type_code' => 'TEST',
    'status' => 'approved',
    'valid_from' => '2027-01-01',
    'valid_to' => '2027-12-31',
    'template_ref' => 'sample-v1',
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
expectFailure(fn () => $create(['valid_to' => '2026-12-01']), 'invalid range');
checkDraft(ContractVersion::count() === 1, 'no duplicate writes');
$first->signed_document_ref = 'signed-v1';
$first->status = 'signed';
$first->save();
$link = ['previous_version_id' => $first->id];
expectFailure(fn () => $svc->create(1, $other, (string) Str::uuid(), $link + $input), 'wrong employee');
$next = $create($link + ['valid_from' => '2028-01-01', 'valid_to' => null]);
checkDraft($next->previousVersion->signed_document_ref === 'signed-v1', 'retain signed original');
checkDraft(!$svc->hasPotentialOverlap($next), 'adjacent terms');
checkDraft($svc->hasPotentialOverlap($create(['valid_from' => '2027-12-31'])), 'inclusive overlap');
$migration->down();
