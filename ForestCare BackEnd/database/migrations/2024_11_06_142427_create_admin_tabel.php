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
        Schema::create('admin_tabel', function (Blueprint $table) {
            $table->bigIncrements('id_user'); // Menjadikan custom_id sebagai auto increment primary key
            $table->string('email', 50); // string = type data, title = variable
            $table->string('username', 50); 
            $table->string('password', 255); 
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('admin_tabel');
    }
};

