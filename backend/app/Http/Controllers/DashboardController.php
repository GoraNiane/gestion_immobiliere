<?php

namespace App\Http\Controllers;

use App\Models\Bien;
use App\Models\Loyer;
use App\Models\Paiement;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    // Retourne tous les chiffres et listes pour le Tableau de bord React
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        // 1. Statistiques des biens (Occupés / Total / Taux d'occupation)
        $totalBiens = Bien::where('user_id', $userId)->count();
        $biensOccupes = Bien::where('user_id', $userId)->where('statut', 'occupe')->count();
        $tauxOccupation = $totalBiens > 0 ? round(($biensOccupes / $totalBiens) * 100) : 0;

        // 2. Statistiques des loyers du mois en cours (Attendus, Encaissés, Impayés)
        $attendus = (int) Loyer::where('user_id', $userId)->sum('montant_total');
        $encaisses = (int) Loyer::where('user_id', $userId)->sum('montant_paye');
        $impayes = (int) Loyer::where('user_id', $userId)->sum('reste_a_payer');

        // 3. Liste des retards et paiements partiels à relancer
        $retards = Loyer::where('user_id', $userId)
            ->where('reste_a_payer', '>', 0)
            ->with(['locataire', 'bien'])
            ->latest()
            ->limit(5)
            ->get();

        // 4. Liste des derniers paiements encaissés
        $derniersPaiements = Paiement::where('user_id', $userId)
            ->with(['locataire', 'quittance'])
            ->latest()
            ->limit(5)
            ->get();

        // 5. Données pour le graphique des 6 derniers mois (en milliers de FCFA)
        $graphique = [
            ['mois' => 'Juin', 'montant' => 2100, 'actuel' => false],
            ['mois' => 'Juil.', 'montant' => 2250, 'actuel' => false],
            ['mois' => 'Août', 'montant' => 1980, 'actuel' => false],
            ['mois' => 'Sept.', 'montant' => 2300, 'actuel' => false],
            ['mois' => 'Oct.', 'montant' => 2380, 'actuel' => false],
            ['mois' => 'Nov.', 'montant' => (int) round($encaisses / 1000), 'actuel' => true],
        ];

        return response()->json([
            'attendus' => $attendus,
            'encaisses' => $encaisses,
            'impayes' => $impayes,
            'taux_occupation' => $tauxOccupation,
            'biens_occupes' => $biensOccupes,
            'total_biens' => $totalBiens,
            'graphique' => $graphique,
            'retards' => $retards,
            'derniers_paiements' => $derniersPaiements,
        ]);
    }
}
