<?php

namespace App\Http\Controllers;

use App\Models\Paiement;
use App\Models\Quittance;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;

class QuittanceController extends Controller
{
    // Liste de toutes les quittances du propriétaire
    public function index(Request $request)
    {
        $quittances = Quittance::where('user_id', $request->user()->id)
            ->with(['proprietaire', 'locataire', 'loyer.bien', 'paiement'])
            ->latest()
            ->get();

        return response()->json($quittances);
    }

    // Liste de tous les paiements enregistrés
    public function paiements(Request $request)
    {
        $paiements = Paiement::where('user_id', $request->user()->id)
            ->with(['locataire', 'loyer.bien', 'quittance'])
            ->latest()
            ->get();

        return response()->json($paiements);
    }

    // Télécharger la quittance en fichier PDF grâce à DomPDF
    public function telechargerPdf($id)
    {
        $quittance = Quittance::with(['proprietaire', 'locataire', 'loyer.bien', 'paiement'])
            ->findOrFail($id);

        $pdf = Pdf::loadView('quittance', ['quittance' => $quittance]);

        return $pdf->download($quittance->numero . '.pdf');
    }
}
