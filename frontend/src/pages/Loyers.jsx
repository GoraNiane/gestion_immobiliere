import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import LayoutProprietaire from '../components/LayoutProprietaire';
import CarteQuittance from '../components/CarteQuittance';
import { formaterFCFA, getLoyers, payerLoyer } from '../api';

export default function Loyers() {
  const [loyers, setLoyers] = useState([]);
  const [loyerSelectionne, setLoyerSelectionne] = useState(null);
  const [montant, setMontant] = useState('');
  const [modePaiement, setModePaiement] = useState('wave');
  const [message, setMessage] = useState('');
  const [quittanceGeneree, setQuittanceGeneree] = useState(null);

  async function chargerLoyers() {
    const liste = await getLoyers();
    setLoyers(liste);
  }

  useEffect(() => {
    chargerLoyers();
  }, []);

  function ouvrirModalPaiement(loyer) {
    setLoyerSelectionne(loyer);
    setMontant(String(loyer.reste_a_payer));
    setModePaiement('wave');
  }

  async function validerPaiement(e) {
    e.preventDefault();
    const res = await payerLoyer(loyerSelectionne.id, montant, modePaiement);
    setLoyerSelectionne(null);
    setMessage(res.message);
    if (res.quittance) {
      setQuittanceGeneree(res.quittance);
    }
    chargerLoyers();
  }

  return (
    <LayoutProprietaire titre="Loyers" sousTitre="Suivi des échéances, paiements partiels et encaissements">
      {message && (
        <div className="bg-[#e2f8ee] text-[#147a42] px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{message}</span>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50 text-left text-slate-500">
            <tr>
              <th className="px-5 py-3.5 font-semibold">Locataire & Bien</th>
              <th className="px-5 py-3.5 font-semibold">Période</th>
              <th className="px-5 py-3.5 font-semibold">Total</th>
              <th className="px-5 py-3.5 font-semibold">Reste à payer</th>
              <th className="px-5 py-3.5 font-semibold">Statut</th>
              <th className="px-5 py-3.5 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loyers.map((loyer) => (
              <tr key={loyer.id}>
                <td className="px-5 py-3.5">
                  <span className="font-bold text-[#1b263b] block">
                    {loyer.locataire_nom || `${loyer.locataire?.prenom} ${loyer.locataire?.nom}`}
                  </span>
                  <span className="text-xs text-slate-500">
                    {loyer.bien_titre || loyer.bien?.titre}
                  </span>
                </td>
                <td className="px-5 py-3.5 capitalize">{loyer.periode}</td>
                <td className="px-5 py-3.5 font-semibold">{formaterFCFA(loyer.montant_total)}</td>
                <td className="px-5 py-3.5 font-extrabold text-[#b91c1c]">
                  {formaterFCFA(loyer.reste_a_payer)}
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className={`px-3 py-1 rounded-lg text-xs font-semibold ${
                      loyer.statut === 'paye'
                        ? 'bg-[#e2f8ee] text-[#147a42]'
                        : loyer.statut === 'partiel'
                        ? 'bg-[#fef3c7] text-[#b45309]'
                        : 'bg-[#fee2e2] text-[#b91c1c]'
                    }`}
                  >
                    {loyer.statut === 'paye' ? 'Payé' : loyer.statut === 'partiel' ? 'Partiel' : 'En retard'}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  {loyer.reste_a_payer > 0 && (
                    <button
                      type="button"
                      onClick={() => ouvrirModalPaiement(loyer)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#14a37f] text-white text-xs font-bold"
                    >
                      Encaisser
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Fenêtre pour enregistrer un paiement complet ou partiel */}
      {loyerSelectionne && (
        <div className="fixed inset-0 bg-slate-900/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl">
            <h3 className="font-extrabold text-lg text-[#1b263b]">Enregistrer un paiement</h3>
            <p className="text-xs text-slate-500">
              Reste à payer : <strong>{formaterFCFA(loyerSelectionne.reste_a_payer)}</strong>
            </p>
            <form onSubmit={validerPaiement} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Montant reçu (FCFA) — partiel ou complet
                </label>
                <input
                  type="number"
                  required
                  min="500"
                  max={loyerSelectionne.reste_a_payer}
                  value={montant}
                  onChange={(e) => setMontant(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2.5 font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Mode de paiement</label>
                <select
                  value={modePaiement}
                  onChange={(e) => setModePaiement(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 p-2.5"
                >
                  <option value="wave">Wave</option>
                  <option value="orange_money">Orange Money</option>
                  <option value="especes">Espèces</option>
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setLoyerSelectionne(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold"
                >
                  Annuler
                </button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-[#14a37f] text-white text-xs font-bold">
                  Valider & Générer Quittance
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fenêtre aperçu de la quittance générée */}
      {quittanceGeneree && (
        <div className="fixed inset-0 bg-slate-900/70 z-50 flex items-center justify-center p-4">
          <CarteQuittance quittance={quittanceGeneree} onFermer={() => setQuittanceGeneree(null)} />
        </div>
      )}
    </LayoutProprietaire>
  );
}
