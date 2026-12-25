<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emp_employees', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->unsignedBigInteger('user_id')->nullable();
            $table->string('employee_code', 40);
            $table->string('full_name', 160);
            $table->string('work_email', 160);
            $table->string('work_phone', 40)->nullable();
            $table->unsignedBigInteger('company_id');
            $table->unsignedBigInteger('department_id');
            $table->unsignedBigInteger('position_id');
            $table->string('job_title', 160);
            $table->uuid('manager_id')->nullable();
            $table->uuid('parent_employee_id')->nullable();
            $table->date('start_date');
            $table->date('effective_date');
            $table->string('status', 32)->default('pending_onboarding');
            $table->string('onboarding_stage', 32)->default('draft');
            $table->text('rejection_reason')->nullable();
            $table->unsignedInteger('version')->default(1);
            $table->string('idempotency_key', 100);
            $table->string('creation_hash', 64);
            $table->unsignedBigInteger('created_by');
            $table->unsignedBigInteger('submitted_by')->nullable();
            $table->timestamp('submitted_at')->nullable();
            $table->unsignedBigInteger('approved_by')->nullable();
            $table->timestamp('approved_at')->nullable();
            $table->timestamp('activated_at')->nullable();
            $table->timestamps();

            $table->foreign('user_id', 'emp_emp_user_fk')
                ->references('id')->on('users')->nullOnDelete();
            $table->foreign('company_id', 'emp_emp_comp_fk')
                ->references('id')->on('emp_companies')->restrictOnDelete();
            $table->foreign('department_id', 'emp_emp_dept_fk')
                ->references('id')->on('emp_departments')->restrictOnDelete();
            $table->foreign('position_id', 'emp_emp_pos_fk')
                ->references('id')->on('emp_positions')->restrictOnDelete();
            $table->foreign('created_by', 'emp_emp_creator_fk')
                ->references('id')->on('users')->restrictOnDelete();
            $table->foreign('submitted_by', 'emp_emp_sub_fk')
                ->references('id')->on('users')->nullOnDelete();
            $table->foreign('approved_by', 'emp_emp_app_fk')
                ->references('id')->on('users')->nullOnDelete();

            $table->unique('employee_code', 'emp_emp_code_uq');
            $table->unique('work_email', 'emp_emp_email_uq');
            $table->unique('idempotency_key', 'emp_emp_idem_uq');
            $table->unique('user_id', 'emp_emp_user_uq');
            $table->index(['status', 'onboarding_stage'], 'emp_emp_stat_stg_idx');
            $table->index(['company_id', 'department_id'], 'emp_emp_org_idx');
            $table->index('manager_id', 'emp_emp_mgr_idx');
        });

        // Self-referencing foreign keys added after table creation for SQL Server & PostgreSQL compatibility.
        Schema::table('emp_employees', function (Blueprint $table): void {
            $table->foreign('manager_id', 'emp_emp_mgr_fk')
                ->references('id')->on('emp_employees')->noActionOnDelete();
            $table->foreign('parent_employee_id', 'emp_emp_parent_fk')
                ->references('id')->on('emp_employees')->noActionOnDelete();
        });

        Schema::create('emp_employee_pii', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->uuid('employee_id');
            $table->text('national_id_number')->nullable();
            $table->text('tax_code')->nullable();
            $table->string('personal_email', 160)->nullable();
            $table->string('personal_phone', 40)->nullable();
            $table->text('home_address')->nullable();
            $table->date('date_of_birth')->nullable();
            $table->string('emergency_contact_name', 120)->nullable();
            $table->string('emergency_contact_phone', 40)->nullable();
            $table->unsignedInteger('version')->default(1);
            $table->timestamps();

            $table->foreign('employee_id', 'emp_pii_emp_fk')
                ->references('id')->on('emp_employees')->cascadeOnDelete();
            $table->unique('employee_id', 'emp_pii_emp_uq');
        });

        Schema::create('emp_onboarding_checklist_items', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->uuid('employee_id');
            $table->string('code', 40);
            $table->string('label', 160);
            $table->boolean('is_required')->default(true);
            $table->boolean('is_completed')->default(false);
            $table->timestamp('completed_at')->nullable();
            $table->unsignedBigInteger('completed_by')->nullable();
            $table->string('notes', 500)->nullable();
            $table->timestamps();

            $table->foreign('employee_id', 'emp_chk_emp_fk')
                ->references('id')->on('emp_employees')->cascadeOnDelete();
            $table->foreign('completed_by', 'emp_chk_actor_fk')
                ->references('id')->on('users')->nullOnDelete();
            $table->unique(['employee_id', 'code'], 'emp_chk_emp_code_uq');
            $table->index(['employee_id', 'is_required', 'is_completed'], 'emp_chk_ready_idx');
        });

        Schema::create('emp_employee_documents', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->uuid('employee_id');
            $table->string('document_type', 40);
            $table->string('original_filename', 255);
            $table->string('storage_disk', 40);
            $table->string('storage_path', 500);
            $table->string('mime_type', 120);
            $table->unsignedBigInteger('size_bytes');
            $table->string('sha256_checksum', 64);
            $table->boolean('ai_processing_consent')->default(false);
            $table->timestamp('consent_recorded_at')->nullable();
            $table->unsignedBigInteger('consent_recorded_by')->nullable();
            $table->string('consent_note', 500)->nullable();
            $table->boolean('is_sensitive_pii')->default(true);
            $table->unsignedBigInteger('uploaded_by');
            $table->timestamps();

            $table->foreign('employee_id', 'emp_doc_emp_fk')
                ->references('id')->on('emp_employees')->cascadeOnDelete();
            $table->foreign('consent_recorded_by', 'emp_doc_cby_fk')
                ->references('id')->on('users')->nullOnDelete();
            $table->foreign('uploaded_by', 'emp_doc_uby_fk')
                ->references('id')->on('users')->restrictOnDelete();
            $table->index(['employee_id', 'document_type'], 'emp_doc_emp_type_idx');
            $table->index(['document_type', 'ai_processing_consent'], 'emp_doc_ai_cns_idx');
        });

        Schema::create('emp_onboarding_audits', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->uuid('employee_id');
            $table->unsignedBigInteger('actor_id');
            $table->string('action', 60);
            $table->string('from_status', 32)->nullable();
            $table->string('to_status', 32)->nullable();
            $table->string('from_stage', 32)->nullable();
            $table->string('to_stage', 32)->nullable();
            $table->unsignedInteger('employee_version');
            $table->text('reason')->nullable();
            $table->json('metadata')->nullable();
            $table->timestamp('created_at')->useCurrent();

            $table->foreign('employee_id', 'emp_aud_emp_fk')
                ->references('id')->on('emp_employees')->cascadeOnDelete();
            $table->foreign('actor_id', 'emp_aud_actor_fk')
                ->references('id')->on('users')->restrictOnDelete();
            $table->index(['employee_id', 'created_at'], 'emp_aud_emp_time_idx');
            $table->index('action', 'emp_aud_action_idx');
        });

        Schema::create('emp_integration_handoffs', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->uuid('event_id');
            $table->uuid('source_employee_id');
            $table->string('target_module', 60);
            $table->string('handoff_type', 60);
            $table->unsignedInteger('source_version');
            $table->string('idempotency_key', 120);
            $table->string('status', 32)->default('pending');
            $table->string('status_reason', 500)->nullable();
            $table->json('payload');
            $table->unsignedBigInteger('requested_by');
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamps();

            $table->foreign('source_employee_id', 'emp_hnd_emp_fk')
                ->references('id')->on('emp_employees')->cascadeOnDelete();
            $table->foreign('requested_by', 'emp_hnd_req_fk')
                ->references('id')->on('users')->restrictOnDelete();
            $table->unique('event_id', 'emp_hnd_event_uq');
            $table->unique('idempotency_key', 'emp_hnd_idem_uq');
            $table->index(['source_employee_id', 'status'], 'emp_hnd_emp_stat_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emp_integration_handoffs');
        Schema::dropIfExists('emp_onboarding_audits');
        Schema::dropIfExists('emp_employee_documents');
        Schema::dropIfExists('emp_onboarding_checklist_items');
        Schema::dropIfExists('emp_employee_pii');
        Schema::dropIfExists('emp_employees');
    }
};
