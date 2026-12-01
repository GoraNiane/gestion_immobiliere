<?php

namespace Tests\Feature;

use App\Models\Bien;
use App\Models\Contrat;
use App\Models\Locataire;
use App\Models\Loyer;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ImmoGestTest extends TestCase
{
    use RefreshDatabase;

    public function test_un_proprietaire_peut_se_connecter(): void
    {
        User::create([
            'nom' => 'Pape Diagne',
            'email' => 'pape@immogest.sn',
            'role' => 'proprietaire',
            'password' => Hash::make('password'),
        ]);

        $response = $this->postJson('/api/connexion', [
            'email' => 'pape@immogest.sn',
            'password' => 'password',
        ]);

        $response->assertStatus(200)->assertJsonStructure(['token', 'user']);
    }

    public function test_un_proprietaire_peut_ajouter_un_bien(): void
    {
        $pape = User::create([
            'nom' => 'Pape Diagne',
            'email' => 'pape@immogest.sn',
            'role' => 'proprietaire',
            'password' => Hash::make('password'),
        ]);

        $response = $this->actingAs($pape)->postJson('/api/biens', [
            'titre' => 'Studio Mermoz',
            'type' => 'studio',
            'adresse' => 'Rue MZ-18',
            'quartier' => 'Mermoz',
            'loyer_mensuel' => 150000,
            'charges' => 10000,
        ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('biens', ['titre' => 'Studio Mermoz']);
    }

    public function test_paiement_partiel_cree_une_quittance_et_met_a_jour_le_reste(): void
    {
        $pape = User::create([
            'nom' => 'Pape Diagne',
            'email' => 'pape@immogest.sn',
            'role' => 'proprietaire',
            'password' => Hash::make('password'),
        ]);

        $bien = Bien::create([
            'user_id' => $pape->id,
            'titre' => 'Studio Mermoz',
            'type' => 'studio',
            'adresse' => 'Mermoz',
            'quartier' => 'Mermoz',
            'loyer_mensuel' => 150000,
            'charges' => 10000,
            'statut' => 'occupe',
        ]);

        $locataire = Locataire::create([
            'user_id' => $pape->id,
            'prenom' => 'Awa',
            'nom' => 'Diop',
            'telephone' => '+221 77 512 34 56',
            'piece_identite' => 'CNI 12345',
        ]);

        $contrat = Contrat::create([
            'user_id' => $pape->id,
            'bien_id' => $bien->id,
            'locataire_id' => $locataire->id,
            'date_entree' => '2026-01-01',
            'loyer_convenu' => 150000,
            'charges' => 10000,
            'statut' => 'actif',
        ]);

        $loyer = Loyer::create([
            'user_id' => $pape->id,
            'contrat_id' => $contrat->id,
            'bien_id' => $bien->id,
            'locataire_id' => $locataire->id,
            'periode' => 'novembre 2026',
            'mois' => 11,
            'annee' => 2026,
            'date_echeance' => '2026-11-05',
            'montant_loyer' => 150000,
            'montant_charges' => 10000,
            'montant_total' => 160000,
            'montant_paye' => 0,
            'reste_a_payer' => 160000,
            'statut' => 'impaye',
        ]);

        // Paiement partiel de 100 000 FCFA par Wave
        $response = $this->actingAs($pape)->postJson("/api/loyers/{$loyer->id}/payer", [
            'montant' => 100000,
            'mode_paiement' => 'wave',
        ]);

        $response->assertStatus(201);
        $this->assertDatabaseHas('loyers', [
            'id' => $loyer->id,
            'montant_paye' => 100000,
            'reste_a_payer' => 60000,
            'statut' => 'partiel',
        ]);
        $this->assertDatabaseHas('quittances', [
            'loyer_id' => $loyer->id,
            'montant_paye' => 100000,
            'reste_du' => 60000,
            'est_partiel' => true,
        ]);
    }
}
