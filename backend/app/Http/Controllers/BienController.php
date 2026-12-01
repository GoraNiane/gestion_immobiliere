<?php

namespace App\Http\Controllers;

use App\Models\Bien;
use Illuminate\Http\Request;

class BienController extends Controller
{
    // Afficher tous les biens du propriétaire connecté
    public function index(Request $request)
    {
        $biens = Bien::where('user_id', $request->user()->id)
            ->with('contratActif.locataire')
            ->latest()
            ->get();

        return response()->json($biens);
    }

    // Ajouter un nouveau bien
    public function store(Request $request)
    {
        // 1. Validation des données du formulaire React
        $donnees = $request->validate([
            'titre' => 'required|string|max:255',
            'type' => 'required|in:maison,appartement,studio',
            'adresse' => 'required|string|max:255',
            'quartier' => 'required|string|max:100',
            'ville' => 'nullable|string|max:100',
            'loyer_mensuel' => 'required|integer|min:5000',
            'charges' => 'nullable|integer|min:0',
            'statut' => 'nullable|in:vacant,occupe,en_travaux',
            'description' => 'nullable|string',
        ]);

        // 2. On associe le bien au propriétaire connecté
        $donnees['user_id'] = $request->user()->id;
        $donnees['ville'] = $donnees['ville'] ?? 'Dakar';
        $donnees['charges'] = $donnees['charges'] ?? 0;
        $donnees['statut'] = $donnees['statut'] ?? 'vacant';

        $bien = Bien::create($donnees);

        return response()->json([
            'message' => 'Bien ajouté avec succès.',
            'bien' => $bien,
        ], 201);
    }

    // Modifier un bien
    public function update(Request $request, $id)
    {
        $bien = Bien::findOrFail($id);

        // Sécurité : seul le propriétaire du bien peut le modifier
        if ($bien->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        $donnees = $request->validate([
            'titre' => 'required|string|max:255',
            'type' => 'required|in:maison,appartement,studio',
            'adresse' => 'required|string|max:255',
            'quartier' => 'required|string|max:100',
            'ville' => 'nullable|string|max:100',
            'loyer_mensuel' => 'required|integer|min:5000',
            'charges' => 'nullable|integer|min:0',
            'statut' => 'nullable|in:vacant,occupe,en_travaux',
            'description' => 'nullable|string',
        ]);

        $bien->update($donnees);

        return response()->json([
            'message' => 'Bien modifié avec succès.',
            'bien' => $bien,
        ]);
    }

    // Supprimer un bien
    public function destroy(Request $request, $id)
    {
        $bien = Bien::findOrFail($id);

        if ($bien->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Accès refusé.'], 403);
        }

        // On empêche la suppression si un contrat est encore actif
        if ($bien->contratActif) {
            return response()->json([
                'message' => 'Impossible de supprimer un bien occupé par un locataire.',
            ], 422);
        }

        $bien->delete();

        return response()->json(['message' => 'Bien supprimé avec succès.']);
    }
}
