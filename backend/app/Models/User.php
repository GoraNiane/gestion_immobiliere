<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens;

    protected $fillable = [
        'nom',
        'email',
        'telephone',
        'adresse',
        'role',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    // Un propriétaire possède plusieurs biens
    public function biens()
    {
        return $this->hasMany(Bien::class);
    }

    // Un propriétaire gère plusieurs locataires
    public function locataires()
    {
        return $this->hasMany(Locataire::class);
    }
}
