<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Contrat extends Model
{
    use SoftDeletes;

    protected $table = 'contrats';

    protected $fillable = [
        'user_id',
        'bien_id',
        'locataire_id',
        'date_entree',
        'date_sortie',
        'loyer_convenu',
        'charges',
        'caution',
        'jour_echeance',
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

    public function loyers()
    {
        return $this->hasMany(Loyer::class);
    }
}
