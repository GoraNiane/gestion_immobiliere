import React from 'react';
import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import MenuGauche from './MenuGauche';

// Gabarit commun à toutes les pages du propriétaire (Menu à gauche + Contenu à droite)
export default function LayoutProprietaire({ titre, sousTitre = 'Novembre 2026', children }) {
  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col md:flex-row">
      <MenuGauche />

      <main className="flex-1 p-5 sm:p-8 max-w-7xl mx-auto w-full space-y-6">
        {/* Barre du haut : Titre + Cloche + Initiales PD */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-[#1b263b]">{titre}</h1>
            <p className="text-sm text-slate-500 mt-0.5">{sousTitre}</p>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/loyers"
              className="p-2 rounded-xl text-slate-400 hover:text-[#1b263b] hover:bg-white transition"
              title="Voir les loyers en retard"
            >
              <Bell className="w-5 h-5" />
            </Link>
            <Link
              to="/parametres"
              className="w-10 h-10 rounded-full bg-[#1b263b] text-white font-bold text-xs flex items-center justify-center shadow-sm"
              title="Pape Diagne"
            >
              PD
            </Link>
          </div>
        </div>

        {/* Contenu de la page */}
        {children}
      </main>
    </div>
  );
}
