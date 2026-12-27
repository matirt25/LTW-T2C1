<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('emp_companies', function (Blueprint $table): void {
            $table->id();
            $table->string('code', 40);
            $table->string('name', 160);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->unique('code', 'emp_comp_code_uq');
            $table->index('is_active', 'emp_comp_active_idx');
        });

        Schema::create('emp_departments', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('company_id');
            $table->unsignedBigInteger('parent_id')->nullable();
            $table->string('code', 40);
            $table->string('name', 160);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->foreign('company_id', 'emp_dept_comp_fk')
                ->references('id')->on('emp_companies')->restrictOnDelete();
            $table->foreign('parent_id', 'emp_dept_parent_fk')
                ->references('id')->on('emp_departments')->nullOnDelete();

            $table->unique(['company_id', 'code'], 'emp_dept_comp_code_uq');
            $table->index(['company_id', 'is_active'], 'emp_dept_comp_act_idx');
        });

        Schema::create('emp_positions', function (Blueprint $table): void {
            $table->id();
            $table->unsignedBigInteger('department_id');
            $table->string('code', 40);
            $table->string('title', 160);
            $table->boolean('is_approved')->default(true);
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->foreign('department_id', 'emp_pos_dept_fk')
                ->references('id')->on('emp_departments')->restrictOnDelete();

            $table->unique(['department_id', 'code'], 'emp_pos_dept_code_uq');
            $table->index(['department_id', 'is_approved', 'is_active'], 'emp_pos_ready_idx');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('emp_positions');
        Schema::dropIfExists('emp_departments');
        Schema::dropIfExists('emp_companies');
    }
};
