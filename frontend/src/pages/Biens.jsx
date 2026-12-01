import React, { useEffect, useState } from 'react';
import { Plus, CheckCircle2 } from 'lucide-react';
import LayoutProprietaire from '../components/LayoutProprietaire';
import { ajouterBien, formaterFCFA, getBiens } from '../api';

export default function Biens() {
  const [biens, setBiens] = useState([]);
  const [message, setMessage] = useState('');

  // Champs du formulaire d'ajout
  const [titre, setTitre] = useState('');
  const [type, setType] = useState('appartement');
  const [quartier, setQuartier] = useState('');
  const [adresse, setAdresse] = useState('');
  const [loyerMensuel, setLoyerMensuel] = useState('');
  const [charges, setCharges] = useState('10000');

  async function chargerBiens() {
    const liste = await getBiens();
    setBiens(liste);
  }

  useEffect(() => {
    chargerBiens();
  }, []);

  async function gererAjout(e) {
    e.preventDefault();
    const res = await ajouterBien({
      titre,
      type,
      quartier,
      ville: 'Dakar',
      adresse,
      loyer_mensuel: loyerMensuel,
      charges,
      statut: 'vacant',
    });

    // On vide le formulaire et on recharge la liste
    setTitre('');
    setQuartier('');
    setAdresse('');
    setLoyerMensuel('');
    setMessage(res.message || 'Bien ajouté !');
    chargerBiens();
  }

  return (
    <LayoutProprietaire titre="Biens" sousTitre="Maisons, appartements et studios">
      {message && (
        <div className="bg-[#e2f8ee] text-[#147a42] px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Liste des biens */}
        <div className="lg:col-span-8 space-y-4">
          {biens.map((bien) => (
            <div key={bien.id} className="bg-white rounded-2xl p-5 border border-slate-200 flex items-center justify-between gap-4">
              <div>
                <span
                  className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                    bien.statut === 'occupe'
                      ? 'bg-[#e2f8ee] text-[#147a42]'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {bien.statut === 'occupe' ? 'Occupé' : 'Vacant'}
                </span>
                <h3 className="font-bold text-base text-[#1b263b] mt-1">{bien.titre}</h3>
                <p className="text-xs text-slate-500">
                  {bien.type} · {bien.adresse}, {bien.quartier} ({bien.ville})
                </p>
              </div>
              <div className="text-right">
                <p className="text-lg font-extrabold text-[#1b263b]">{formaterFCFA(bien.loyer_mensuel)}</p>
                <p className="text-xs text-slate-500">+ {formaterFCFA(bien.charges)} charges</p>
              </div>
            </div>
          ))}
        </div>

        {/* Formulaire pour ajouter un bien */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 h-fit">
          <h2 className="font-bold text-base text-[#1b263b] mb-4 flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#14a37f]" />
            Ajouter un bien
          </h2>

          <form onSubmit={gererAjout} className="space-y-3 text-sm">
            <input
              type="text"
              required
              placeholder="Titre (ex: Studio Mermoz)"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-2.5"
            />
            <div className="grid grid-cols-2 gap-2">
              <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-xl border border-slate-300 p-2.5">
                <option value="appartement">Appartement</option>
                <option value="maison">Maison</option>
                <option value="studio">Studio</option>
              </select>
              <input
                type="text"
                required
                placeholder="Quartier"
                value={quartier}
                onChange={(e) => setQuartier(e.target.value)}
                className="rounded-xl border border-slate-300 p-2.5"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Adresse"
              value={adresse}
              onChange={(e) => setAdresse(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-2.5"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="number"
                required
                placeholder="Loyer (FCFA)"
                value={loyerMensuel}
                onChange={(e) => setLoyerMensuel(e.target.value)}
                className="rounded-xl border border-slate-300 p-2.5"
              />
              <input
                type="number"
                placeholder="Charges"
                value={charges}
                onChange={(e) => setCharges(e.target.value)}
                className="rounded-xl border border-slate-300 p-2.5"
              />
            </div>
            <button type="submit" className="w-full py-2.5 rounded-xl bg-[#14a37f] text-white font-bold">
              Enregistrer
            </button>
          </form>
        </div>
      </div>
    </LayoutProprietaire>
  );
}
