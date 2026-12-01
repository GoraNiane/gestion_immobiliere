<?php

use Illuminate\Support\Facades\Route;

// Le backend Laravel sert uniquement d'API JSON pour le frontend React
Route::get('/', function () {
    return response()->json([
        'application' => 'ImmoGest Sénégal API',
        'statut' => 'En ligne',
        'frontend' => 'http://localhost:5173',
    ]);
});
