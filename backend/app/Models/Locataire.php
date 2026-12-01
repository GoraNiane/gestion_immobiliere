<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Locataire extends Model
{
    use SoftDeletes;

    protected $table = 'locataires';

    protected $fillable = [
        'user_id',
        'prenom',
        'nom',
        'telephone',
        'email',
        'piece_identite',
        'profession',
    ];

    // Contrat en cours du locataire
    public function contratActif()
    {
        return $this->hasOne(Contrat::class)->where('statut', 'actif');
    }

    // Tous les loyers de ce locataire
    public function loyers()
    {
        return $this->hasMany(Loyer::class);
    }

    // Toutes les quittances de ce locataire
    public function quittances()
    {
        return $this->hasMany(Quittance::class);
    }
}
