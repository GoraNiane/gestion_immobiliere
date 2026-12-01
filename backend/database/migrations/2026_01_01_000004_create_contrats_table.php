<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Table des contrats de location (lie 1 bien à 1 locataire)
        Schema::create('contrats', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('bien_id')->constrained('biens')->onDelete('cascade');
            $table->foreignId('locataire_id')->constrained('locataires')->onDelete('cascade');
            $table->date('date_entree');
            $table->date('date_sortie')->nullable();
            $table->integer('loyer_convenu'); // En FCFA
            $table->integer('charges')->default(0);
            $table->integer('caution')->default(0);
            $table->integer('jour_echeance')->default(5); // Ex: le 5 de chaque mois
            $table->enum('statut', ['actif', 'termine'])->default('actif');
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contrats');
    }
};
