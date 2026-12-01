<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class RoleMiddleware
{
    // Vérifie si l'utilisateur connecté a le bon rôle (ex: proprietaire, locataire, admin)
    public function handle(Request $request, Closure $next, string $role)
    {
        if (!$request->user() || $request->user()->role !== $role) {
            return response()->json([
                'message' => 'Accès refusé : rôle non autorisé.',
            ], 403);
        }

        return $next($request);
    }
}
