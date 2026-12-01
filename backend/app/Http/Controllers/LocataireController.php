<?php

namespace App\Http\Controllers;

use App\Models\Bien;
use App\Models\Contrat;
use App\Models\Locataire;
use App\Models\Loyer;
use Illuminate\Http\Request;

class LocataireController extends Controller
{
    // Lister tous les locataires du propriétaire connecté
    public function index(Request $request)
    {
        $locataires = Locataire::where('user_id', $request->user()->id)
            ->with('contratActif.bien')
            ->latest()
            ->get()
            ->map(function ($locataire) {
                // On calcule le total restant dû pour ce locataire
                $locataire->solde_du = Loyer::where('locataire_id', $locataire->id)
                    ->where('reste_a_payer', '>', 0)
                    ->sum('reste_a_payer');

                return $locataire;
            });

        return response()->json($locataires);
    }

    // Ajouter un nouveau locataire
    public function store(Request $request)
    {
        $donnees = $request->validate([
            'prenom' => 'required|string|max:100',
            'nom' => 'required|string|max:100',
            'telephone' => 'required|string|max:30',
            'email' => 'nullable|email',
            'piece_identite' => 'required|string|max:100',
            'profession' => 'nullable|string|max:100',
        ]);

        $donnees['user_id'] = $request->user()->id;

        $locataire = Locataire::create($donnees);

        return response()->json([
            'message' => 'Locataire ajouté avec succès.',
            'locataire' => $locataire,
        ], 201);
    }

    // Créer un contrat de location entre un bien et un locataire
    public function creerContrat(Request $request)
    {
        $donnees = $request->validate([
            'bien_id' => 'required|exists:biens,id',
            'locataire_id' => 'required|exists:locataires,id',
            'date_entree' => 'required|date',
            'loyer_convenu' => 'required|integer|min:5000',
            'charges' => 'nullable|integer|min:0',
            'caution' => 'nullable|integer|min:0',
            'jour_echeance' => 'nullable|integer|min:1|max:28',
        ]);

        // Règle importante : un bien ne peut avoir qu'un seul contrat actif à la fois
        $contratDejaActif = Contrat::where('bien_id', $donnees['bien_id'])
            ->where('statut', 'actif')
            ->exists();

        if ($contratDejaActif) {
            return response()->json([
                'message' => 'Ce bien possède déjà un contrat actif !',
            ], 422);
        }

        // 1. On crée le contrat
        $contrat = Contrat::create([
            'user_id' => $request->user()->id,
            'bien_id' => $donnees['bien_id'],
            'locataire_id' => $donnees['locataire_id'],
            'date_entree' => $donnees['date_entree'],
            'loyer_convenu' => $donnees['loyer_convenu'],
            'charges' => $donnees['charges'] ?? 0,
            'caution' => $donnees['caution'] ?? 0,
            'jour_echeance' => $donnees['jour_echeance'] ?? 5,
            'statut' => 'actif',
        ]);

        // 2. On passe automatiquement le bien en statut "occupe"
        Bien::where('id', $donnees['bien_id'])->update(['statut' => 'occupe']);

        return response()->json([
            'message' => 'Contrat créé avec succès.',
            'contrat' => $contrat->load(['bien', 'locataire']),
        ], 201);
    }

    // Terminer / résilier un contrat
    public function terminerContrat(Request $request, $id)
    {
        $contrat = Contrat::findOrFail($id);

        if ($contrat->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $contrat->update([
            'statut' => 'termine',
            'date_sortie' => now()->toDateString(),
        ]);

        // Le bien redevient vacant
        Bien::where('id', $contrat->bien_id)->update(['statut' => 'vacant']);

        return response()->json(['message' => 'Contrat terminé et bien libéré.']);
    }
}
