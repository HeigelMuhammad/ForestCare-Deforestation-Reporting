<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class test_model extends Model
{
    use HasFactory;

    protected $table = 'test'; // Pastikan model merujuk ke tabel 'user'
    protected $primaryKey = 'id_test'; // Set custom_id as the primary key
    public $incrementing = true; // Enable auto-incrementing 
    protected $keyType = 'int'; // Define the primary key type as integer

    // Define fillable fields for mass assignment
    protected $fillable = ['nama'];
}
