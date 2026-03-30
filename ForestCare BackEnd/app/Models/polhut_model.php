<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class polhut_model extends Model
{
    use HasFactory;

    // Nama tabel di database
    protected $table = 'polisi_hutan';

    // Kolom primary key
    protected $primaryKey = 'nip';

    // Menonaktifkan incrementing karena primary key bukan tipe integer auto-increment
    public $incrementing = false;

    // Tipe primary key adalah integer
    protected $keyType = 'integer';

    // Kolom yang dapat diisi (mass assignment)
    protected $fillable = [
        'nip',
        'nama',
        'foto',
    ];
}
