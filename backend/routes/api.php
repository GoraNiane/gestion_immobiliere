<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BienController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\LocataireController;
use App\Http\Controllers\LoyerController;
use App\Http\Controllers\QuittanceController;
use Illuminate\Support\Facades\Route;

// ==========================================
// 1. ROUTES PUBLIQUES (sans connexion)
// ==========================================
Route::post('/inscription', [AuthController::class, 'inscription']);
Route::post('/connexion', [AuthController::class, 'connexion']);

// ==========================================
// 2. ROUTES PROTÉGÉES (token Sanctum obligatoire)
// ==========================================
Route::middleware('auth:sanctum')->group(function () {
    // Profil et déconnexion
    Route::get('/profil', [AuthController::class, 'profil']);
    Route::put('/profil', [AuthController::class, 'modifierProfil']);
    Route::post('/deconnexion', [AuthController::class, 'deconnexion']);

    // Tableau de bord
    Route::get('/dashboard', [DashboardController::class, 'index']);

    // Biens immobiliers (CRUD complet)
    Route::get('/biens', [BienController::class, 'index']);
    Route::post('/biens', [BienController::class, 'store']);
    Route::put('/biens/{id}', [BienController::class, 'update']);
    Route::delete('/biens/{id}', [BienController::class, 'destroy']);

    // Locataires et Contrats
    Route::get('/locataires', [LocataireController::class, 'index']);
    Route::post('/locataires', [LocataireController::class, 'store']);
    Route::post('/contrats', [LocataireController::class, 'creerContrat']);
    Route::post('/contrats/{id}/terminer', [LocataireController::class, 'terminerContrat']);

    // Loyers et Paiements (Wave, Orange Money, Espèces, Partiels)
    Route::get('/loyers', [LoyerController::class, 'index']);
    Route::post('/loyers/generer-mois', [LoyerController::class, 'genererMois']);
    Route::post('/loyers/{id}/payer', [LoyerController::class, 'payer']);
    Route::post('/loyers/{id}/relancer', [LoyerController::class, 'relancer']);

    // Quittances PDF et historique des paiements
    Route::get('/paiements', [QuittanceController::class, 'paiements']);
    Route::get('/quittances', [QuittanceController::class, 'index']);
    Route::get('/quittances/{id}/pdf', [QuittanceController::class, 'telechargerPdf']);
});
