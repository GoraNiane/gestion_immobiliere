<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Table des biens immobiliers (maisons, appartements, studios)
        Schema::create('biens', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // Le propriétaire
            $table->string('titre'); // Ex: Studio Mermoz
            $table->enum('type', ['maison', 'appartement', 'studio'])->default('appartement');
            $table->string('adresse');
            $table->string('quartier');
            $table->string('ville')->default('Dakar');
            $table->integer('loyer_mensuel'); // Montant en FCFA
            $table->integer('charges')->default(0); // Charges en FCFA
            $table->enum('statut', ['vacant', 'occupe', 'en_travaux'])->default('vacant');
            $table->text('description')->nullable();
            $table->timestamps();
            $table->softDeletes(); // Suppression logique (on garde l'historique)
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('biens');
    }
};
