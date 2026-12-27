<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('emp_contract_versions', function (Blueprint $t): void {
            $t->text('terms')->nullable();
            $t->uuid('contract_id')->nullable();
            $t->unsignedInteger('version_no')->nullable();
            $t->string('approval_ref')->nullable();
            $t->unsignedSmallInteger('required_signatures')->nullable();
            $t->unsignedSmallInteger('remind_days')->nullable();
            $t->unsignedBigInteger('approved_by')->nullable();
            $t->timestamp('reminded_at')->nullable();
        });
        Schema::create('hr_contracts', function (Blueprint $t): void {
            $t->uuid('id')->primary();
            $t->foreignUuid('employee_id')->constrained('emp_employees');
            $t->unsignedInteger('last_version');
        });
        Schema::create('hr_contract_templates', function (Blueprint $t): void {
            $t->string('ref', 100)->primary();
            $t->string('type_code', 64);
            $t->text('body');
            $t->unsignedSmallInteger('required_signatures');
            $t->unsignedSmallInteger('remind_days');
            $t->boolean('approved')->default(false);
        });
        Schema::create('hr_contract_files', function (Blueprint $t): void {
            $t->foreignUuid('contract_id')->primary()->constrained('emp_contract_versions');
            $t->string('digest', 64);
            $t->timestamp('signed_at');
            $t->json('signatures');
        });
        Schema::create('hr_contract_audits', function (Blueprint $t): void {
            $t->id();
            $t->foreignUuid('record_id')->constrained('emp_contract_versions');
            $t->unsignedBigInteger('actor_id')->nullable();
            $t->string('action', 40);
            $t->string('before_status', 40)->nullable();
            $t->string('after_status', 40);
            $t->text('reason')->nullable();
            $t->unsignedInteger('version');
            $t->timestamp('created_at');
            $t->unique(['record_id','version'], 'hr_contract_audit_uq');
            $t->uuid('request_id')->nullable();
            $t->string('request_hash',64)->nullable();
            $t->index(['actor_id','request_id']);
            $t->unsignedBigInteger('notify_user_id')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hr_contract_audits');
        Schema::dropIfExists('hr_contract_files');
        Schema::dropIfExists('hr_contracts');
        Schema::dropIfExists('hr_contract_templates');
        Schema::table('emp_contract_versions', function (Blueprint $t): void {
            $t->dropColumn(['contract_id', 'version_no', 'approval_ref', 'terms', 'required_signatures', 'remind_days', 'approved_by', 'reminded_at']);
        });
    }
};
