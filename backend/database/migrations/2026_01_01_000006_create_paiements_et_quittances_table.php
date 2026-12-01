<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Table des paiements (complets ou partiels : Wave, Orange Money, Espèces...)
        Schema::create('paiements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('loyer_id')->constrained('loyers')->onDelete('cascade');
            $table->foreignId('locataire_id')->constrained('locataires')->onDelete('cascade');
            $table->integer('montant'); // Montant payé en FCFA
            $table->enum('mode_paiement', ['wave', 'orange_money', 'especes', 'virement'])->default('wave');
            $table->string('reference_transaction')->nullable(); // Ex: WAVE-12345
            $table->date('date_paiement');
            $table->timestamps();
        });

        // Table des quittances PDF générées automatiquement à chaque paiement
        Schema::create('quittances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('paiement_id')->constrained('paiements')->onDelete('cascade');
            $table->foreignId('loyer_id')->constrained('loyers')->onDelete('cascade');
            $table->foreignId('locataire_id')->constrained('locataires')->onDelete('cascade');
            $table->string('numero')->unique(); // Ex: QUI-2026-0142
            $table->string('periode');          // Ex: Novembre 2026
            $table->integer('montant_paye');
            $table->integer('reste_du')->default(0);
            $table->boolean('est_partiel')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quittances');
        Schema::dropIfExists('paiements');
    }
};
