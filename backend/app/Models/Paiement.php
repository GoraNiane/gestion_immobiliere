<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Paiement extends Model
{
    protected $table = 'paiements';

    protected $fillable = [
        'user_id',
        'loyer_id',
        'locataire_id',
        'montant',
        'mode_paiement',
        'reference_transaction',
        'date_paiement',
    ];

    public function loyer()
    {
        return $this->belongsTo(Loyer::class);
    }

    public function locataire()
    {
        return $this->belongsTo(Locataire::class);
    }

    public function quittance()
    {
        return $this->hasOne(Quittance::class);
    }
}
