import React from 'react';
import { Download, Share2, Stamp } from 'lucide-react';
import { formaterFCFA } from '../api';

// Composant qui affiche une Quittance de loyer exactement comme la maquette ImmoGest
export default function CarteQuittance({ quittance, onFermer }) {
  if (!quittance) return null;

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden max-w-lg w-full mx-auto">
      {/* Bandeau bleu marine */}
      <div className="bg-[#1b263b] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-lg bg-[#14a37f] flex items-center justify-center font-bold text-sm">
            □
          </span>
          <span className="font-bold text-base">ImmoGest</span>
        </div>
        <span className="text-xs font-semibold text-[#74d2f7]">
          N° {quittance.numero}
        </span>
      </div>

      {/* Corps du document */}
      <div className="p-6 space-y-5 text-sm text-[#1e293b]">
        <div>
          <h2 className="text-lg font-extrabold text-[#1b263b] uppercase">
            {quittance.reste_du > 0 ? 'REÇU DE PAIEMENT PARTIEL' : 'QUITTANCE DE LOYER'}
          </h2>
          <p className="text-slate-500 text-xs mt-0.5">Période : {quittance.periode}</p>
        </div>

        {/* Propriétaire & Locataire */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#f1f5f9] rounded-xl p-3.5">
            <span className="text-[11px] text-slate-500 block">Propriétaire</span>
            <strong className="text-[#1b263b] block mt-0.5">{quittance.proprietaire_nom}</strong>
            <span className="text-xs text-slate-500">{quittance.proprietaire_adresse}</span>
          </div>

          <div className="bg-[#f1f5f9] rounded-xl p-3.5">
            <span className="text-[11px] text-slate-500 block">Locataire</span>
            <strong className="text-[#1b263b] block mt-0.5">{quittance.locataire_nom}</strong>
            <span className="text-xs text-slate-500">{quittance.bien_titre}</span>
          </div>
        </div>

        {/* Détails des montants */}
        <div className="divide-y divide-slate-100 border-t border-b border-slate-100">
          <div className="py-2.5 flex justify-between">
            <span className="text-slate-600">Loyer mensuel</span>
            <span className="font-semibold">{formaterFCFA(quittance.montant_loyer)}</span>
          </div>
          <div className="py-2.5 flex justify-between">
            <span className="text-slate-600">Charges</span>
            <span className="font-semibold">{formaterFCFA(quittance.montant_charges)}</span>
          </div>
          <div className="py-3 flex justify-between font-bold">
            <span>Total payé</span>
            <span className="text-[#147a42] text-base">{formaterFCFA(quittance.montant_paye)}</span>
          </div>
          <div className="py-2.5 flex justify-between text-slate-500">
            <span>Reste dû</span>
            <span>{formaterFCFA(quittance.reste_du)}</span>
          </div>
        </div>

        <p className="text-xs text-slate-500">
          Payé par {quittance.mode_paiement} le {quittance.date_paiement}
        </p>

        {/* Zone signature "Pour acquit" */}
        <div className="pt-2 flex items-end justify-between">
          <div>
            <span className="text-xs text-slate-500 block mb-6">Pour acquit</span>
            <div className="w-36 border-b-2 border-[#1b263b]" />
          </div>

          <div className="w-14 h-14 rounded-xl border border-slate-200 flex items-center justify-center">
            <Stamp className="w-6 h-6 text-[#14a37f]" />
          </div>
        </div>

        {/* Boutons d'action */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 print:hidden">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1b263b] text-white text-xs font-semibold hover:bg-slate-800"
            >
              <Download className="w-3.5 h-3.5" />
              Imprimer / PDF
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent(
                `Bonjour ${quittance.locataire_nom}, voici votre quittance ${quittance.numero} (${quittance.periode}) de ${formaterFCFA(quittance.montant_paye)}.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#14a37f] text-white text-xs font-semibold hover:bg-[#118c6d]"
            >
              <Share2 className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          </div>

          {onFermer && (
            <button
              type="button"
              onClick={onFermer}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100"
            >
              Fermer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
