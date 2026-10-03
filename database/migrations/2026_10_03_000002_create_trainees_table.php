<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('trainees', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->unique()->constrained('users')->nullOnDelete();
            $table->bigInteger('etablissement_id')->index();
            $table->bigInteger('wilaya_id')->index();
            $table->foreignId('specialty_id')->nullable()->constrained('specialties')->nullOnDelete();

            $table->string('registration_code')->unique();
            $table->string('first_name');
            $table->string('last_name');
            $table->enum('gender', ['MALE', 'FEMALE']);
            $table->date('birth_date');
            $table->string('birth_place');
            $table->string('passport_number')->index();

            // Secure private file paths
            $table->string('photo_path')->nullable();
            $table->string('passport_path')->nullable();

            // Registration & certification lifecycle
            $table->enum('status', ['DRAFT', 'CERTIFIED', 'ACTIVE', 'SUSPENDED', 'COMPLETED'])->default('DRAFT');
            $table->text('certification_statement')->nullable();
            $table->timestamp('certified_at')->nullable();
            $table->foreignId('certified_by')->nullable()->constrained('users')->nullOnDelete();

            $table->timestamps();

            // Foreign keys to legacy imported tables
            $table->foreign('wilaya_id')->references('IDWilayaa')->on('wilaya')->restrictOnDelete();
            $table->foreign('etablissement_id')->references('IDetablissement')->on('etablissement')->restrictOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('trainees');
    }
};
