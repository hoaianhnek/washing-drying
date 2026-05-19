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
        Schema::create('customers', function (Blueprint $table) {
            $table->id();
            $table->string('name')->nullable();
            $table->string('avatar')->nullable();
            $table->string('number_phone', 20)->nullable();
            $table->dateTime('day_of_birth')->nullable();
            $table->text('note')->nullable();
            $table->tinyInteger('classify')->default(1); // 1: mới, 2: quay lại
            $table->timestamps(); // created_at, updated_at
            $table->integer('flg_del')->default(0);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('customers');
    }
};
