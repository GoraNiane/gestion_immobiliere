<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Bien extends Model
{
    use SoftDeletes;

    protected $table = 'biens';

    protected $fillable = [
        'user_id',
        'titre',
        'type',
        'adresse',
        'quartier',
        'ville',
        'loyer_mensuel',
        'charges',
        'statut',
        'description',
    ];

    // Un bien appartient à un propriétaire
    public function proprietaire()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    // Un bien peut avoir un contrat actif à la fois
    public function contratActif()
    {
        return $this->hasOne(Contrat::class)->where('statut', 'actif');
    }

    // Historique des contrats du bien
    public function contrats()
    {
        return $this->hasMany(Contrat::class);
    }
}
