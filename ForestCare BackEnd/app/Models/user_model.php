<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable; // Extend from Authenticatable, not Model
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class user_model extends Authenticatable // Consider renaming to follow StudlyCase convention
{
    use HasFactory, HasApiTokens, Notifiable;

    protected $table = 'users'; // Make sure this matches your database table name
    protected $primaryKey = 'id'; // Set custom primary key
    public $incrementing = true; // Enable auto-incrementing 
    protected $keyType = 'int'; // Define the primary key type as integer

    // Define fillable fields for mass assignment
    protected $fillable = [
        'name',
        'email',
        'password'
    ];

    // Hide sensitive fields
    protected $hidden = [
        'password',
        'remember_token',
    ];
}
