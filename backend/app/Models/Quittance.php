<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Quittance extends Model
{
    protected $table = 'quittances';

    protected $fillable = [
        'user_id',
        'paiement_id',
        'loyer_id',
        'locataire_id',
        'numero',
        'periode',
        'montant_paye',
        'reste_du',
        'est_partiel',
    ];

    public function proprietaire()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function paiement()
    {
        return $this->belongsTo(Paiement::class);
    }

    public function loyer()
    {
        return $this->belongsTo(Loyer::class);
    }

    public function locataire()
    {
        return $this->belongsTo(Locataire::class);
    }
}
