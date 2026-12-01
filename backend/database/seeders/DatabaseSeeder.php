<?php

namespace Database\Seeders;

use App\Models\Bien;
use App\Models\Contrat;
use App\Models\Locataire;
use App\Models\Loyer;
use App\Models\Paiement;
use App\Models\Quittance;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Créer le compte Propriétaire principal (Pape Diagne)
        $pape = User::create([
            'nom' => 'Pape Diagne',
            'email' => 'proprietaire@immogest.sn',
            'telephone' => '+221 77 654 32 10',
            'adresse' => 'Dakar, Sénégal',
            'role' => 'proprietaire',
            'password' => Hash::make('password'),
        ]);

        // 2. Créer un compte Locataire (Awa Diop)
        User::create([
            'nom' => 'Awa Diop',
            'email' => 'locataire@immogest.sn',
            'telephone' => '+221 77 512 34 56',
            'adresse' => 'Mermoz, Dakar',
            'role' => 'locataire',
            'password' => Hash::make('password'),
        ]);

        // 3. Créer les biens immobiliers
        $studioMermoz = Bien::create([
            'user_id' => $pape->id,
            'titre' => 'Studio Mermoz',
            'type' => 'studio',
            'adresse' => 'Rue MZ-18, Mermoz',
            'quartier' => 'Mermoz',
            'ville' => 'Dakar',
            'loyer_mensuel' => 150000,
            'charges' => 10000,
            'statut' => 'occupe',
        ]);

        $apptSacreCoeur = Bien::create([
            'user_id' => $pape->id,
            'titre' => 'Appt. Sacré-Cœur',
            'type' => 'appartement',
            'adresse' => 'Villa 118, Sacré-Cœur 3',
            'quartier' => 'Sacré-Cœur 3',
            'ville' => 'Dakar',
            'loyer_mensuel' => 235000,
            'charges' => 15000,
            'statut' => 'occupe',
        ]);

        $villaOuakam = Bien::create([
            'user_id' => $pape->id,
            'titre' => 'Villa Ouakam',
            'type' => 'maison',
            'adresse' => 'Cité Avion, Ouakam',
            'quartier' => 'Ouakam',
            'ville' => 'Dakar',
            'loyer_mensuel' => 380000,
            'charges' => 20000,
            'statut' => 'occupe',
        ]);

        Bien::create([
            'user_id' => $pape->id,
            'titre' => 'Appartement F4 Almadies',
            'type' => 'appartement',
            'adresse' => 'Zone 8, Almadies',
            'quartier' => 'Almadies',
            'ville' => 'Dakar',
            'loyer_mensuel' => 450000,
            'charges' => 25000,
            'statut' => 'vacant',
        ]);

        // 4. Créer les locataires
        $awa = Locataire::create([
            'user_id' => $pape->id,
            'prenom' => 'Awa',
            'nom' => 'Diop',
            'telephone' => '+221 77 512 34 56',
            'email' => 'awa.diop@immogest.sn',
            'piece_identite' => 'CNI 2 754 1994 01822',
            'profession' => 'Architecte',
        ]);

        $fatou = Locataire::create([
            'user_id' => $pape->id,
            'prenom' => 'Fatou',
            'nom' => 'Sow',
            'telephone' => '+221 78 302 99 11',
            'email' => 'fatou.sow@immogest.sn',
            'piece_identite' => 'CNI 2 811 1991 04412',
            'profession' => 'Consultante',
        ]);

        $ibrahima = Locataire::create([
            'user_id' => $pape->id,
            'prenom' => 'Ibrahima',
            'nom' => 'Ba',
            'telephone' => '+221 76 440 12 88',
            'email' => 'ibrahima.ba@immogest.sn',
            'piece_identite' => 'CNI 1 620 1985 09310',
            'profession' => 'Commerçant',
        ]);

        // 5. Créer les contrats actifs
        $contratAwa = Contrat::create([
            'user_id' => $pape->id,
            'bien_id' => $studioMermoz->id,
            'locataire_id' => $awa->id,
            'date_entree' => '2026-01-01',
            'loyer_convenu' => 150000,
            'charges' => 10000,
            'caution' => 300000,
            'jour_echeance' => 5,
            'statut' => 'actif',
        ]);

        $contratFatou = Contrat::create([
            'user_id' => $pape->id,
            'bien_id' => $apptSacreCoeur->id,
            'locataire_id' => $fatou->id,
            'date_entree' => '2026-02-01',
            'loyer_convenu' => 235000,
            'charges' => 15000,
            'caution' => 470000,
            'jour_echeance' => 5,
            'statut' => 'actif',
        ]);

        $contratIbrahima = Contrat::create([
            'user_id' => $pape->id,
            'bien_id' => $villaOuakam->id,
            'locataire_id' => $ibrahima->id,
            'date_entree' => '2026-03-01',
            'loyer_convenu' => 380000,
            'charges' => 20000,
            'caution' => 760000,
            'jour_echeance' => 5,
            'statut' => 'actif',
        ]);

        // 6. Créer les loyers de Novembre 2026 (1 payé Wave, 1 en retard, 1 partiel)
        $loyerAwa = Loyer::create([
            'user_id' => $pape->id,
            'contrat_id' => $contratAwa->id,
            'bien_id' => $studioMermoz->id,
            'locataire_id' => $awa->id,
            'periode' => 'novembre 2026',
            'mois' => 11,
            'annee' => 2026,
            'date_echeance' => '2026-11-05',
            'montant_loyer' => 150000,
            'montant_charges' => 10000,
            'montant_total' => 160000,
            'montant_paye' => 160000,
            'reste_a_payer' => 0,
            'statut' => 'paye',
        ]);

        $paiementAwa = Paiement::create([
            'user_id' => $pape->id,
            'loyer_id' => $loyerAwa->id,
            'locataire_id' => $awa->id,
            'montant' => 160000,
            'mode_paiement' => 'wave',
            'reference_transaction' => 'WAVE-2026-88412',
            'date_paiement' => '2026-11-03',
        ]);

        Quittance::create([
            'user_id' => $pape->id,
            'paiement_id' => $paiementAwa->id,
            'loyer_id' => $loyerAwa->id,
            'locataire_id' => $awa->id,
            'numero' => 'QUI-2026-0142',
            'periode' => 'novembre 2026',
            'montant_paye' => 160000,
            'reste_du' => 0,
            'est_partiel' => false,
        ]);

        Loyer::create([
            'user_id' => $pape->id,
            'contrat_id' => $contratFatou->id,
            'bien_id' => $apptSacreCoeur->id,
            'locataire_id' => $fatou->id,
            'periode' => 'novembre 2026',
            'mois' => 11,
            'annee' => 2026,
            'date_echeance' => '2026-11-05',
            'montant_loyer' => 235000,
            'montant_charges' => 15000,
            'montant_total' => 250000,
            'montant_paye' => 0,
            'reste_a_payer' => 250000,
            'statut' => 'en_retard',
        ]);

        Loyer::create([
            'user_id' => $pape->id,
            'contrat_id' => $contratIbrahima->id,
            'bien_id' => $villaOuakam->id,
            'locataire_id' => $ibrahima->id,
            'periode' => 'novembre 2026',
            'mois' => 11,
            'annee' => 2026,
            'date_echeance' => '2026-11-05',
            'montant_loyer' => 380000,
            'montant_charges' => 20000,
            'montant_total' => 400000,
            'montant_paye' => 240000,
            'reste_a_payer' => 160000,
            'statut' => 'partiel',
        ]);
    }
}
