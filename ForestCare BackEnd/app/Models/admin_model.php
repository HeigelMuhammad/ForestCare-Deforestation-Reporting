<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Hash;

class admin_model extends Model
{
    use HasFactory;

    // Nama tabel di database
    protected $table = 'admin_tabel';

    // Primary key
    protected $primaryKey = 'id_admin';

    // Primary key menggunakan auto-increment
    public $incrementing = true;

    // Tipe data primary key
    protected $keyType = 'int';

    // Kolom yang bisa diisi melalui mass assignment
    protected $fillable = ['email', 'username', 'password'];

    /**
     * Mutator untuk otomatis meng-hash password saat disimpan.
     */
    public function setPasswordAttribute($value)
    {
        $this->attributes['password'] = Hash::make($value);
    }
}
