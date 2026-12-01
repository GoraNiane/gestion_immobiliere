<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // Inscription d'un nouveau propriétaire
    public function inscription(Request $request)
    {
        // 1. On vérifie que les champs envoyés par React sont valides
        $donnees = $request->validate([
            'nom' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'telephone' => 'nullable|string|max:30',
            'adresse' => 'nullable|string|max:255',
            'password' => 'required|string|min:6',
        ]);

        // 2. On crée l'utilisateur avec son mot de passe crypté
        $user = User::create([
            'nom' => $donnees['nom'],
            'email' => $donnees['email'],
            'telephone' => $donnees['telephone'] ?? null,
            'adresse' => $donnees['adresse'] ?? 'Dakar, Sénégal',
            'role' => 'proprietaire',
            'password' => Hash::make($donnees['password']),
        ]);

        // 3. On génère un token Sanctum pour que React reste connecté
        $token = $user->createToken('token-react')->plainTextToken;

        return response()->json([
            'message' => 'Compte créé avec succès',
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    // Connexion d'un utilisateur (propriétaire ou locataire)
    public function connexion(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // On cherche l'utilisateur par son email
        $user = User::where('email', $request->email)->first();

        // On vérifie si le mot de passe correspond
        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Email ou mot de passe incorrect.',
            ], 401);
        }

        $token = $user->createToken('token-react')->plainTextToken;

        return response()->json([
            'message' => 'Connexion réussie',
            'user' => $user,
            'token' => $token,
        ]);
    }

    // Récupérer l'utilisateur connecté
    public function profil(Request $request)
    {
        return response()->json($request->user());
    }

    // Modifier son profil (nom, téléphone, adresse pour les quittances)
    public function modifierProfil(Request $request)
    {
        $user = $request->user();

        $donnees = $request->validate([
            'nom' => 'required|string|max:255',
            'telephone' => 'nullable|string|max:30',
            'adresse' => 'nullable|string|max:255',
        ]);

        $user->update($donnees);

        return response()->json([
            'message' => 'Profil mis à jour avec succès.',
            'user' => $user,
        ]);
    }

    // Déconnexion (on supprime le token)
    public function deconnexion(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json(['message' => 'Déconnexion réussie.']);
    }
}
