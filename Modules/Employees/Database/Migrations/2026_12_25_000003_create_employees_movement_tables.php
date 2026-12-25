<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emp_employee_movements', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->uuid('employee_id');
            $table->uuid('parent_movement_id')->nullable();
            $table->string('change_type', 40);
            $table->json('before_snapshot');
            $table->json('after_snapshot');
            $table->unsignedBigInteger('target_company_id');
            $table->unsignedBigInteger('target_department_id');
            $table->unsignedBigInteger('target_position_id');
            $table->string('target_job_title', 160);
            $table->uuid('target_manager_id')->nullable();
            $table->date('effective_date');
            $table->text('reason');
            $table->string('reference_basis', 500)->nullable();
            $table->uuid('attachment_document_id')->nullable();
            $table->boolean('is_retroactive')->default(false);
            $table->boolean('retroactive_reconciled')->default(false);
            $table->text('retroactive_reconciliation_note')->nullable();
            $table->unsignedBigInteger('retroactive_reconciled_by')->nullable();
            $table->timestamp('retroactive_reconciled_at')->nullable();
            $table->string('status', 32)->default('proposed');
            $table->text('decision_reason')->nullable();
            $table->unsignedInteger('version')->default(1);
            $table->string('idempotency_key', 100);
            $table->string('creation_hash', 64);
            $table->unsignedBigInteger('created_by');
            $table->unsignedBigInteger('approved_by')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->unsignedBigInteger('applied_by')->nullable();
            $table->timestamp('applied_at')->nullable();
            $table->timestamps();

            $table->foreign('employee_id', 'emp_mov_emp_fk')
                ->references('id')->on('emp_employees')->cascadeOnDelete();
            $table->foreign('target_company_id', 'emp_mov_comp_fk')
                ->references('id')->on('emp_companies')->restrictOnDelete();
            $table->foreign('target_department_id', 'emp_mov_dept_fk')
                ->references('id')->on('emp_departments')->restrictOnDelete();
            $table->foreign('target_position_id', 'emp_mov_pos_fk')
                ->references('id')->on('emp_positions')->restrictOnDelete();
            $table->foreign('target_manager_id', 'emp_mov_mgr_fk')
                ->references('id')->on('emp_employees')->noActionOnDelete();
            $table->foreign('attachment_document_id', 'emp_mov_doc_fk')
                ->references('id')->on('emp_employee_documents')->nullOnDelete();
            $table->foreign('created_by', 'emp_mov_cby_fk')
                ->references('id')->on('users')->restrictOnDelete();
            $table->foreign('approved_by', 'emp_mov_aby_fk')
                ->references('id')->on('users')->nullOnDelete();
            $table->foreign('applied_by', 'emp_mov_apby_fk')
                ->references('id')->on('users')->nullOnDelete();
            $table->foreign('retroactive_reconciled_by', 'emp_mov_rby_fk')
                ->references('id')->on('users')->nullOnDelete();

            $table->unique('idempotency_key', 'emp_mov_idem_uq');
            $table->index(['employee_id', 'effective_date', 'status'], 'emp_mov_emp_eff_st_idx');
            $table->index(['status', 'effective_date'], 'emp_mov_due_idx');
            $table->index('change_type', 'emp_mov_type_idx');
            $table->index('is_retroactive', 'emp_mov_retro_idx');
        });

        // Self-reference added after creation for PostgreSQL & SQL Server compatibility.
        Schema::table('emp_employee_movements', function (Blueprint $table): void {
            $table->foreign('parent_movement_id', 'emp_mov_parent_fk')
                ->references('id')->on('emp_employee_movements')->noActionOnDelete();
        });

        Schema::create('emp_employee_work_histories', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->uuid('employee_id');
            $table->uuid('movement_id')->nullable();
            $table->unsignedBigInteger('company_id');
            $table->unsignedBigInteger('department_id');
            $table->unsignedBigInteger('position_id');
            $table->string('job_title', 160);
            $table->uuid('manager_id')->nullable();
            $table->date('valid_from');
            $table->date('valid_to')->nullable();
            $table->string('source_type', 32)->default('onboarding');
            $table->text('change_reason')->nullable();
            $table->unsignedBigInteger('recorded_by');
            $table->timestamps();

            $table->foreign('employee_id', 'emp_wh_emp_fk')
                ->references('id')->on('emp_employees')->cascadeOnDelete();
            $table->foreign('movement_id', 'emp_wh_mov_fk')
                ->references('id')->on('emp_employee_movements')->nullOnDelete();
            $table->foreign('company_id', 'emp_wh_comp_fk')
                ->references('id')->on('emp_companies')->restrictOnDelete();
            $table->foreign('department_id', 'emp_wh_dept_fk')
                ->references('id')->on('emp_departments')->restrictOnDelete();
            $table->foreign('position_id', 'emp_wh_pos_fk')
                ->references('id')->on('emp_positions')->restrictOnDelete();
            $table->foreign('manager_id', 'emp_wh_mgr_fk')
                ->references('id')->on('emp_employees')->noActionOnDelete();
            $table->foreign('recorded_by', 'emp_wh_rby_fk')
                ->references('id')->on('users')->restrictOnDelete();

            $table->unique(['employee_id', 'valid_from'], 'emp_wh_emp_from_uq');
            $table->index(['employee_id', 'valid_from', 'valid_to'], 'emp_wh_asof_idx');
        });

        Schema::create('emp_movement_audits', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->uuid('movement_id');
            $table->uuid('employee_id');
            $table->unsignedBigInteger('actor_id');
            $table->string('action', 60);
            $table->string('from_status', 32)->nullable();
            $table->string('to_status', 32)->nullable();
            $table->unsignedInteger('movement_version');
            $table->text('reason')->nullable();
            $table->json('before_summary')->nullable();
            $table->json('after_summary')->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->foreign('movement_id', 'emp_maud_mov_fk')
                ->references('id')->on('emp_employee_movements')->cascadeOnDelete();
            $table->foreign('employee_id', 'emp_maud_emp_fk')
                ->references('id')->on('emp_employees')->cascadeOnDelete();
            $table->foreign('actor_id', 'emp_maud_act_fk')
                ->references('id')->on('users')->restrictOnDelete();

            $table->index(['movement_id', 'created_at'], 'emp_maud_mov_tm_idx');
            $table->index('action', 'emp_maud_act_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emp_movement_audits');
        Schema::dropIfExists('emp_employee_work_histories');
        Schema::dropIfExists('emp_employee_movements');
    }
};
