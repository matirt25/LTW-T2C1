<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emp_leave_requests', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('employee_id')->constrained('emp_employees');
            $table->foreignId('created_by')->constrained('users');
            $table->string('type_code', 64);
            $table->dateTime('starts_at');
            $table->dateTime('ends_at');
            // Store instants in UTC and keep the original IANA timezone.
            $table->string('timezone', 64);
            $table->foreignId('approver_id')->nullable()->constrained('users');
            $table->unsignedInteger('charged_minutes')->nullable();
            $table->string('planning_event_id')->nullable();
            $table->string('status', 32)->default('draft');
            $table->unsignedInteger('version')->default(1);
            $table->uuid('idempotency_key');
            $table->string('creation_hash', 64);
            $table->timestamps();
            $table->unique(['created_by', 'idempotency_key'], 'emp_leave_request_uq');
            $table->index(['employee_id', 'starts_at', 'ends_at'], 'emp_leave_dates_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emp_leave_requests');
    }
};
