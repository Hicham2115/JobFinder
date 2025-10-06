<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('jobstable', function (Blueprint $table) {
            $table->id();
            $table->string('company_name')->nullable();
            $table->string('employee_type')->nullable();
            $table->string('location')->nullable();
            $table->string('job_type')->nullable();
            $table->string('experience')->nullable();
            $table->text('qualifications')->nullable();
            $table->string('salary');
            $table->date('date_posted');
            $table->text('job_description');
            $table->text('responsibilities_duties');
            $table->text('required_skills');
            $table->string('logo_url')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jobstable');
    }
};
