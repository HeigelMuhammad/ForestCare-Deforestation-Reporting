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
        Schema::create('pelaporan', function (Blueprint $table) {
            $table->id();
            $table->string('jenis_aktivitas');
            $table->string('nomor_telepon');
            $table->string('provinsi'); // Mengganti provinsi_id menjadi provinsi
            $table->string('kabupaten'); // Mengganti kabupaten_id menjadi kabupaten
            $table->string('kecamatan'); // Mengganti kecamatan_id menjadi kecamatan
            $table->string('kelurahan'); // Mengganti kelurahan_id menjadi kelurahan
            $table->date('tanggal_kejadian');
            $table->text('deskripsi');
            $table->string('file_path');
            $table->enum('status', ['Terkirim', 'Diterima', 'Proses Penanganan', 'Selesai'])->default('Terkirim');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('pelaporan');
    }
};
