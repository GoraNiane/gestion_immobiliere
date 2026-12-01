<?php

namespace App\Http\Controllers;

use App\Models\Contrat;
use App\Models\Loyer;
use App\Models\Paiement;
use App\Models\Quittance;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class LoyerController extends Controller
{
    // Liste de tous les loyers (échéances) du propriétaire
    public function index(Request $request)
    {
        // On met d'abord à jour les loyers dont la date limite est dépassée
        Loyer::where('user_id', $request->user()->id)
            ->where('reste_a_payer', '>', 0)
            ->whereDate('date_echeance', '<', now()->toDateString())
            ->where('statut', 'impaye')
            ->update(['statut' => 'en_retard']);

        $loyers = Loyer::where('user_id', $request->user()->id)
            ->with(['bien', 'locataire', 'paiements.quittance'])
            ->latest()
            ->get();

        return response()->json($loyers);
    }

    // Générer les loyers du mois en cours pour tous les contrats actifs
    public function genererMois(Request $request)
    {
        $mois = (int) date('n');
        $annee = (int) date('Y');
        $nomsMois = [
            1 => 'Janvier', 2 => 'Février', 3 => 'Mars', 4 => 'Avril',
            5 => 'Mai', 6 => 'Juin', 7 => 'Juillet', 8 => 'Août',
            9 => 'Septembre', 10 => 'Octobre', 11 => 'Novembre', 12 => 'Décembre',
        ];
        $periode = $nomsMois[$mois] . ' ' . $annee;

        $contratsActifs = Contrat::where('user_id', $request->user()->id)
            ->where('statut', 'actif')
            ->get();

        $nbCrees = 0;

        foreach ($contratsActifs as $contrat) {
            // On évite de créer deux fois le loyer du même mois pour un même contrat
            $existeDeja = Loyer::where('contrat_id', $contrat->id)
                ->where('mois', $mois)
                ->where('annee', $annee)
                ->exists();

            if (!$existeDeja) {
                $total = $contrat->loyer_convenu + $contrat->charges;
                $dateEcheance = sprintf('%04d-%02d-%02d', $annee, $mois, $contrat->jour_echeance);

                Loyer::create([
                    'user_id' => $contrat->user_id,
                    'contrat_id' => $contrat->id,
                    'bien_id' => $contrat->bien_id,
                    'locataire_id' => $contrat->locataire_id,
                    'periode' => $periode,
                    'mois' => $mois,
                    'annee' => $annee,
                    'date_echeance' => $dateEcheance,
                    'montant_loyer' => $contrat->loyer_convenu,
                    'montant_charges' => $contrat->charges,
                    'montant_total' => $total,
                    'montant_paye' => 0,
                    'reste_a_payer' => $total,
                    'statut' => 'impaye',
                ]);

                $nbCrees++;
            }
        }

        return response()->json([
            'message' => "$nbCrees loyer(s) généré(s) pour $periode.",
        ]);
    }

    // Enregistrer un paiement (complet ou partiel) + créer la quittance PDF automatiquement
    public function payer(Request $request, $id)
    {
        $loyer = Loyer::with(['bien', 'locataire'])->findOrFail($id);

        if ($loyer->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $donnees = $request->validate([
            'montant' => 'required|integer|min:500|max:' . $loyer->reste_a_payer,
            'mode_paiement' => 'required|in:wave,orange_money,especes,virement',
            'reference_transaction' => 'nullable|string|max:100',
        ]);

        // On utilise une transaction DB : si une étape échoue, tout est annulé proprement
        $resultat = DB::transaction(function () use ($loyer, $donnees) {
            // 1. Enregistrer le paiement
            $paiement = Paiement::create([
                'user_id' => $loyer->user_id,
                'loyer_id' => $loyer->id,
                'locataire_id' => $loyer->locataire_id,
                'montant' => $donnees['montant'],
                'mode_paiement' => $donnees['mode_paiement'],
                'reference_transaction' => $donnees['reference_transaction'] ?? strtoupper($donnees['mode_paiement']) . '-' . rand(10000, 99999),
                'date_paiement' => now()->toDateString(),
            ]);

            // 2. Mettre à jour le montant payé et le statut du loyer
            $loyer->montant_paye += $donnees['montant'];
            $loyer->reste_a_payer = max(0, $loyer->montant_total - $loyer->montant_paye);
            $loyer->statut = $loyer->reste_a_payer === 0 ? 'paye' : 'partiel';
            $loyer->save();

            // 3. Générer un numéro de quittance séquentiel unique (ex: QUI-2026-0143)
            $numeroSuivant = Quittance::count() + 1;
            $numeroQuittance = sprintf('QUI-%s-%04d', date('Y'), $numeroSuivant);

            // 4. Créer la quittance automatiquement
            $quittance = Quittance::create([
                'user_id' => $loyer->user_id,
                'paiement_id' => $paiement->id,
                'loyer_id' => $loyer->id,
                'locataire_id' => $loyer->locataire_id,
                'numero' => $numeroQuittance,
                'periode' => $loyer->periode,
                'montant_paye' => $donnees['montant'],
                'reste_du' => $loyer->reste_a_payer,
                'est_partiel' => $loyer->reste_a_payer > 0,
            ]);

            return [
                'paiement' => $paiement,
                'quittance' => $quittance->load(['proprietaire', 'locataire', 'loyer.bien', 'paiement']),
            ];
        });

        return response()->json([
            'message' => 'Paiement enregistré et quittance ' . $resultat['quittance']->numero . ' générée !',
            'paiement' => $resultat['paiement'],
            'quittance' => $resultat['quittance'],
        ], 201);
    }

    // Envoyer un rappel au locataire (simulation simple pour projet étudiant)
    public function relancer(Request $request, $id)
    {
        $loyer = Loyer::with('locataire')->findOrFail($id);

        if ($loyer->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        return response()->json([
            'message' => 'Rappel envoyé à ' . $loyer->locataire->prenom . ' ' . $loyer->locataire->nom . ' (' . $loyer->locataire->telephone . ').',
        ]);
    }
}
