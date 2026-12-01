import React, { useEffect, useState } from 'react';
import LayoutProprietaire from '../components/LayoutProprietaire';
import CarteQuittance from '../components/CarteQuittance';
import { formaterFCFA, getQuittances } from '../api';

export default function Quittances() {
  const [quittances, setQuittances] = useState([]);
  const [selection, setSelection] = useState(null);

  useEffect(() => {
    getQuittances().then((liste) => {
      setQuittances(liste);
      if (liste.length > 0) setSelection(liste[0]);
    });
  }, []);

  return (
    <LayoutProprietaire titre="Quittances" sousTitre="Quittances PDF générées automatiquement après chaque paiement">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Liste à gauche */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
          {quittances.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => setSelection(q)}
              className={`w-full p-4 text-left hover:bg-slate-50 flex items-center justify-between ${
                selection?.id === q.id ? 'bg-emerald-50/60' : ''
              }`}
            >
              <div>
                <p className="font-bold text-sm text-[#1b263b]">
                  {q.numero} — {q.locataire_nom || `${q.locataire?.prenom} ${q.locataire?.nom}`}
                </p>
                <p className="text-xs text-slate-500 capitalize">
                  {q.bien_titre || q.loyer?.bien?.titre} · {q.periode}
                </p>
              </div>
              <span className="font-extrabold text-sm text-[#147a42]">
                {formaterFCFA(q.montant_paye)}
              </span>
            </button>
          ))}
        </div>

        {/* Aperçu de la quittance à droite */}
        <div className="lg:col-span-7">
          <CarteQuittance quittance={selection} />
        </div>
      </div>
    </LayoutProprietaire>
  );
}
