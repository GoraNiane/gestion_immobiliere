<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Table des locataires
        Schema::create('locataires', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade'); // Propriétaire qui gère ce locataire
            $table->string('prenom');
            $table->string('nom');
            $table->string('telephone');
            $table->string('email')->nullable();
            $table->string('piece_identite'); // Numéro CNI ou Passeport
            $table->string('profession')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('locataires');
    }
};
