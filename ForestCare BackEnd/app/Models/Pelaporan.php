<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Pelaporan extends Model
{
    use HasFactory;

    protected $table = 'pelaporan';

    // Kolom primary key
    protected $primaryKey = 'id';

    // Menonaktifkan incrementing karena primary key bukan tipe integer auto-increment
    public $incrementing = true;

    // Tipe primary key adalah integer
    protected $keyType = 'integer';

    protected $fillable = [
        'jenis_aktivitas',
        'nomor_telepon',
        'provinsi',
        'kabupaten',
        'kecamatan',
        'kelurahan',
        'tanggal_kejadian',
        'deskripsi',
        'file_path',
        'status'
    ];
    
}
