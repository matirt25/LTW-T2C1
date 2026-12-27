<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('emp_leave_requests', function (Blueprint $t): void {
            $t->text('request_reason')->nullable();
            $t->unsignedBigInteger('balance_id')->nullable();
            $t->boolean('shift_conflict')->default(false);
        });
        Schema::create('hr_leave_policies', function (Blueprint $t): void {
            $t->string('type_code',64)->primary();
            $t->string('label');
            $t->boolean('approved')->default(false);
            $t->boolean('deduct_minutes');
        });
        Schema::create('hr_leave_transactions', function (Blueprint $t): void {
            $t->uuid('idempotency_key')->primary();
            $t->foreignUuid('request_id')->constrained('emp_leave_requests');
            $t->unsignedBigInteger('balance_id');
            $t->integer('delta');
            $t->string('reason_code',30);
            $t->timestamp('created_at');
            $t->unique(['request_id','reason_code']);
        });
        Schema::create('hr_leave_balances', function (Blueprint $t): void {
            $t->id();
            $t->foreignUuid('employee_id')->constrained('emp_employees');
            $t->string('type_code', 64);
            $t->dateTime('starts_at');
            $t->dateTime('ends_at');
            $t->unsignedInteger('remaining_minutes');
            $t->unsignedInteger('version')->default(1);
            $t->unique(['employee_id', 'type_code', 'starts_at'], 'hr_leave_period_uq');
        });
        // Approved working intervals in UTC, including published assignments.
        Schema::create('hr_leave_shifts', function (Blueprint $t): void {
            $t->id();
            $t->foreignUuid('employee_id')->constrained('emp_employees');
            $t->dateTime('starts_at');
            $t->dateTime('ends_at');
            $t->boolean('published')->default(false);
            $t->index(['employee_id', 'starts_at'], 'hr_leave_calendar_idx');
        });
        Schema::create('hr_leave_audits', function (Blueprint $t): void {
            $t->id();
            $t->foreignUuid('record_id')->constrained('emp_leave_requests');
            $t->unsignedBigInteger('actor_id')->nullable();
            $t->string('action', 40);
            $t->string('before_status', 40)->nullable();
            $t->string('after_status', 40);
            $t->text('reason')->nullable();
            $t->unsignedInteger('version');
            $t->timestamp('created_at');
            $t->unique(['record_id','version'], 'hr_leave_audit_uq');
            $t->uuid('request_id')->nullable();
            $t->string('request_hash',64)->nullable();
            $t->index(['actor_id','request_id']);
            $t->unsignedBigInteger('notify_user_id')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('hr_leave_audits');
        Schema::dropIfExists('hr_leave_shifts');
        Schema::dropIfExists('hr_leave_transactions');
        Schema::dropIfExists('hr_leave_policies');
        Schema::dropIfExists('hr_leave_balances');
        Schema::table('emp_leave_requests', function (Blueprint $t): void {
            $t->dropColumn(['request_reason', 'balance_id', 'shift_conflict']);
        });
    }
};
