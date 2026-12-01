import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import LayoutProprietaire from '../components/LayoutProprietaire';

export default function Parametres() {
  const [nom, setNom] = useState('Pape Diagne');
  const [telephone, setTelephone] = useState('+221 77 654 32 10');
  const [adresse, setAdresse] = useState('Dakar, Sénégal');
  const [sauvegarde, setSauvegarde] = useState(false);

  function enregistrer(e) {
    e.preventDefault();
    setSauvegarde(true);
    setTimeout(() => setSauvegarde(false), 3000);
  }

  return (
    <LayoutProprietaire titre="Paramètres" sousTitre="Informations du propriétaire affichées sur les quittances">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 max-w-xl space-y-4">
        {sauvegarde && (
          <div className="bg-[#e2f8ee] text-[#147a42] px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Paramètres enregistrés avec succès !</span>
          </div>
        )}

        <form onSubmit={enregistrer} className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Nom complet</label>
            <input
              type="text"
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-2.5"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Téléphone</label>
            <input
              type="text"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-2.5"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1">Adresse</label>
            <input
              type="text"
              value={adresse}
              onChange={(e) => setAdresse(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-2.5"
            />
          </div>
          <button type="submit" className="px-5 py-2.5 rounded-xl bg-[#14a37f] text-white font-bold">
            Enregistrer
          </button>
        </form>
      </div>
    </LayoutProprietaire>
  );
}
