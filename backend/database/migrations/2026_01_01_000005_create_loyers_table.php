<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Table des échéances mensuelles de loyer
        Schema::create('loyers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('contrat_id')->constrained('contrats')->onDelete('cascade');
            $table->foreignId('bien_id')->constrained('biens')->onDelete('cascade');
            $table->foreignId('locataire_id')->constrained('locataires')->onDelete('cascade');
            $table->string('periode'); // Ex: "Novembre 2026"
            $table->integer('mois');   // 1 à 12
            $table->integer('annee');  // Ex: 2026
            $table->date('date_echeance');
            $table->integer('montant_loyer');
            $table->integer('montant_charges')->default(0);
            $table->integer('montant_total');
            $table->integer('montant_paye')->default(0);
            $table->integer('reste_a_payer');
            $table->enum('statut', ['impaye', 'partiel', 'en_retard', 'paye'])->default('impaye');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('loyers');
    }
};
