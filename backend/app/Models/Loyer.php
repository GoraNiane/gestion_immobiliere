<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Loyer extends Model
{
    use SoftDeletes;

    protected $table = 'loyers';

    protected $fillable = [
        'user_id',
        'contrat_id',
        'bien_id',
        'locataire_id',
        'periode',
        'mois',
        'annee',
        'date_echeance',
        'montant_loyer',
        'montant_charges',
        'montant_total',
        'montant_paye',
        'reste_a_payer',
        'statut',
    ];

    public function bien()
    {
        return $this->belongsTo(Bien::class);
    }

    public function locataire()
    {
        return $this->belongsTo(Locataire::class);
    }

    public function contrat()
    {
        return $this->belongsTo(Contrat::class);
    }

    public function paiements()
    {
        return $this->hasMany(Paiement::class);
    }
}
