import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import LayoutProprietaire from '../components/LayoutProprietaire';
import { formaterFCFA, getPaiements } from '../api';

export default function Paiements() {
  const [paiements, setPaiements] = useState([]);

  useEffect(() => {
    getPaiements().then((liste) => setPaiements(liste));
  }, []);

  return (
    <LayoutProprietaire titre="Paiements" sousTitre="Historique des règlements Wave, Orange Money et Espèces">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-bold text-base text-[#1b263b]">Tous les paiements encaissés</h2>
          <Link to="/espace-locataire" className="px-4 py-2 rounded-xl bg-[#1b263b] text-white text-xs font-bold">
            Simuler un paiement Wave / Orange Money →
          </Link>
        </div>

        <div className="divide-y divide-slate-100 text-sm">
          {paiements.map((p) => (
            <div key={p.id} className="py-3.5 flex items-center justify-between">
              <div>
                <p className="font-bold text-[#1b263b]">
                  {p.locataire_nom || `${p.locataire?.prenom} ${p.locataire?.nom}`}
                </p>
                <p className="text-xs text-slate-500">
                  {p.mode_paiement} · {p.date_courte || p.date_paiement}
                </p>
              </div>
              <span className="font-extrabold text-[#147a42]">{formaterFCFA(p.montant)}</span>
            </div>
          ))}
        </div>
      </div>
    </LayoutProprietaire>
  );
}
