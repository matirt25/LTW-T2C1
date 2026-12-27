<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emp_contract_versions', function (Blueprint $table): void {
            $table->uuid('id')->primary();
            $table->foreignUuid('employee_id')->constrained('emp_employees');
            $table->foreignId('created_by')->constrained('users');
            $table->string('type_code', 64);
            $table->date('valid_from');
            $table->date('valid_to')->nullable();
            $table->foreignUuid('previous_version_id')->nullable()->constrained('emp_contract_versions');
            $table->string('template_ref');
            $table->string('signed_document_ref')->nullable();
            $table->string('signature_ref')->nullable();
            $table->string('status', 32)->default('draft');
            $table->unsignedInteger('version')->default(1);
            $table->uuid('idempotency_key');
            $table->string('creation_hash', 64);
            $table->timestamps();
            $table->unique(['created_by', 'idempotency_key'], 'emp_contract_request_uq');
            $table->index(['employee_id', 'valid_from', 'valid_to'], 'emp_contract_dates_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emp_contract_versions');
    }
};
