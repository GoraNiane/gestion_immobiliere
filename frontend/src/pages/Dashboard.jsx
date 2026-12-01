import React, { useEffect, useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import LayoutProprietaire from '../components/LayoutProprietaire';
import { formaterFCFA, getDashboard, relancerLoyer } from '../api';

// Page principale Tableau de bord (identique à la maquette 1)
export default function Dashboard() {
  const [donnees, setDonnees] = useState(null);
  const [message, setMessage] = useState('');

  // Au chargement de la page, on récupère les statistiques depuis l'API Laravel
  useEffect(() => {
    getDashboard().then((resultat) => setDonnees(resultat));
  }, []);

  async function envoyerRappel(loyerId) {
    const res = await relancerLoyer(loyerId);
    setMessage(res.message);
    setTimeout(() => setMessage(''), 3500);
  }

  if (!donnees) {
    return (
      <LayoutProprietaire titre="Tableau de bord">
        <p className="text-sm text-slate-500">Chargement des statistiques...</p>
      </LayoutProprietaire>
    );
  }

  const maxGraphique = Math.max(...donnees.graphique.map((g) => g.montant), 2500);

  return (
    <LayoutProprietaire titre="Tableau de bord" sousTitre="Novembre 2026">
      {/* Message de confirmation */}
      {message && (
        <div className="bg-[#e2f8ee] border border-[#74ccb3] text-[#147a42] px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{message}</span>
        </div>
      )}

      {/* 1. Les 4 cartes KPI du haut */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <span className="text-xs text-slate-500">Attendus</span>
          <p className="text-2xl font-extrabold text-[#1b263b] mt-1">
            {formaterFCFA(donnees.attendus, false)}
          </p>
          <span className="text-xs text-slate-400">FCFA</span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <span className="text-xs text-slate-500">Encaissés</span>
          <p className="text-2xl font-extrabold text-[#147a42] mt-1">
            {formaterFCFA(donnees.encaisses, false)}
          </p>
          <span className="text-xs text-slate-400">FCFA</span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <span className="text-xs text-slate-500">Impayés</span>
          <p className="text-2xl font-extrabold text-[#b91c1c] mt-1">
            {formaterFCFA(donnees.impayes, false)}
          </p>
          <span className="text-xs text-slate-400">FCFA</span>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm">
          <span className="text-xs text-slate-500">Occupation</span>
          <p className="text-2xl font-extrabold text-[#1b263b] mt-1">
            {donnees.taux_occupation} %
          </p>
          <span className="text-xs text-slate-400">
            {donnees.biens_occupes} biens sur {donnees.total_biens}
          </span>
        </div>
      </div>

      {/* 2. Graphique des 6 mois + Cercle d'occupation des biens */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Histogramme */}
        <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
          <h2 className="font-bold text-sm text-[#1b263b] mb-6">
            Encaissements (en milliers de FCFA)
          </h2>

          <div className="h-48 flex items-end justify-between gap-3 sm:gap-5 pt-6 px-2">
            {donnees.graphique.map((barre, index) => {
              const hauteur = Math.max(25, Math.round((barre.montant / maxGraphique) * 100));
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className={`text-xs ${barre.actuel ? 'font-extrabold text-[#1b263b]' : 'text-slate-500'}`}>
                    {formaterFCFA(barre.montant, false)}
                  </span>
                  <div
                    className={`w-full rounded-t-lg ${barre.actuel ? 'bg-[#14a37f]' : 'bg-[#74ccb3]'}`}
                    style={{ height: `${hauteur}%` }}
                  />
                  <span className={`text-xs ${barre.actuel ? 'font-bold text-[#1b263b]' : 'text-slate-500'}`}>
                    {barre.mois}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Cercle Donut Biens (13/15) */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
          <h2 className="font-bold text-sm text-[#1b263b]">Biens</h2>

          <div className="my-4 flex items-center justify-center relative">
            <svg viewBox="0 0 36 36" className="w-36 h-36 -rotate-90">
              <path
                className="text-slate-200"
                strokeWidth="4.2"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-[#14a37f]"
                strokeDasharray={`${donnees.taux_occupation}, 100`}
                strokeWidth="4.2"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-extrabold text-[#1b263b]">
                {donnees.biens_occupes}/{donnees.total_biens}
              </span>
            </div>
          </div>

          <div className="flex justify-center gap-6 text-xs text-slate-600">
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-[#14a37f]" /> Occupés
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-sm bg-slate-300" /> Vacants
            </span>
          </div>
        </div>
      </div>

      {/* 3. Retards à relancer & Derniers paiements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Liste des retards */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
          <h2 className="font-bold text-sm text-[#1b263b] mb-4">Retards à relancer</h2>
          <div className="divide-y divide-slate-100">
            {donnees.retards.map((retard) => {
              const estPartiel = retard.statut === 'partiel';
              const nomComplet = retard.locataire_nom || `${retard.locataire?.prenom || ''} ${retard.locataire?.nom || ''}`;
              const initiales = retard.initiales || nomComplet.split(' ').map((m) => m[0]).join('');

              return (
                <div key={retard.id} className="py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-full font-bold text-xs flex items-center justify-center ${
                        estPartiel ? 'bg-[#fef3c7] text-[#b45309]' : 'bg-[#fee2e2] text-[#b91c1c]'
                      }`}
                    >
                      {initiales}
                    </span>
                    <div>
                      <p className="font-semibold text-sm text-[#1b263b]">{nomComplet}</p>
                      <p className="text-xs text-slate-500">
                        {retard.detail || `${retard.bien?.titre || ''} · ${retard.statut}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={`font-extrabold text-sm ${estPartiel ? 'text-[#b45309]' : 'text-[#b91c1c]'}`}>
                      {formaterFCFA(retard.reste_a_payer, false)}
                    </span>
                    <button
                      type="button"
                      onClick={() => envoyerRappel(retard.id)}
                      className="p-2 rounded-lg border border-slate-200 text-[#14a37f] hover:bg-emerald-50"
                      title="Envoyer un rappel"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Derniers paiements */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
          <h2 className="font-bold text-sm text-[#1b263b] mb-4">Derniers paiements</h2>
          <div className="divide-y divide-slate-100">
            {donnees.derniers_paiements.map((p) => {
              const nomComplet = p.locataire_nom || `${p.locataire?.prenom || ''} ${p.locataire?.nom || ''}`;
              const initiales = p.initiales || nomComplet.split(' ').map((m) => m[0]).join('');

              return (
                <div key={p.id} className="py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#e2f8ee] text-[#147a42] font-bold text-xs flex items-center justify-center">
                      {initiales}
                    </span>
                    <div>
                      <p className="font-semibold text-sm text-[#1b263b]">{nomComplet}</p>
                      <p className="text-xs text-slate-500">
                        {p.mode_paiement} · {p.date_courte || p.date_paiement}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-sm text-[#1b263b]">
                      {formaterFCFA(p.montant, false)}
                    </span>
                    <Link
                      to="/quittances"
                      className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#e2f8ee] text-[#147a42]"
                    >
                      Payé
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </LayoutProprietaire>
  );
}
