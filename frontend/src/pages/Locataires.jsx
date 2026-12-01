import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import LayoutProprietaire from '../components/LayoutProprietaire';
import { ajouterLocataire, formaterFCFA, getLocataires } from '../api';

export default function Locataires() {
  const [locataires, setLocataires] = useState([]);
  const [message, setMessage] = useState('');

  // Champs du formulaire
  const [prenom, setPrenom] = useState('');
  const [nom, setNom] = useState('');
  const [telephone, setTelephone] = useState('+221 77 ');
  const [pieceIdentite, setPieceIdentite] = useState('');

  async function chargerLocataires() {
    const liste = await getLocataires();
    setLocataires(liste);
  }

  useEffect(() => {
    chargerLocataires();
  }, []);

  async function gererAjout(e) {
    e.preventDefault();
    const res = await ajouterLocataire({
      prenom,
      nom,
      telephone,
      piece_identite: pieceIdentite,
    });
    setPrenom('');
    setNom('');
    setPieceIdentite('');
    setMessage(res.message || 'Locataire ajouté !');
    chargerLocataires();
  }

  return (
    <LayoutProprietaire titre="Locataires" sousTitre="Fiches locataires et soldes restants dus">
      {message && (
        <div className="bg-[#e2f8ee] text-[#147a42] px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{message}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Tableau des locataires */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-100 text-sm">
            <thead className="bg-slate-50 text-left text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-semibold">Locataire</th>
                <th className="px-5 py-3.5 font-semibold">Téléphone</th>
                <th className="px-5 py-3.5 font-semibold">Pièce d'identité</th>
                <th className="px-5 py-3.5 font-semibold text-right">Reste dû</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {locataires.map((loc) => (
                <tr key={loc.id}>
                  <td className="px-5 py-3.5 font-bold text-[#1b263b]">
                    {loc.prenom} {loc.nom}
                  </td>
                  <td className="px-5 py-3.5">{loc.telephone}</td>
                  <td className="px-5 py-3.5 text-xs font-mono">{loc.piece_identite}</td>
                  <td className={`px-5 py-3.5 text-right font-extrabold ${loc.solde_du > 0 ? 'text-[#b91c1c]' : 'text-[#147a42]'}`}>
                    {formaterFCFA(loc.solde_du)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Formulaire d'ajout */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-6 border border-slate-200 h-fit">
          <h2 className="font-bold text-base text-[#1b263b] mb-4">+ Nouveau locataire</h2>
          <form onSubmit={gererAjout} className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="Prénom"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className="rounded-xl border border-slate-300 p-2.5"
              />
              <input
                type="text"
                required
                placeholder="Nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                className="rounded-xl border border-slate-300 p-2.5"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Téléphone (+221 77...)"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-2.5"
            />
            <input
              type="text"
              required
              placeholder="Numéro CNI ou Passeport"
              value={pieceIdentite}
              onChange={(e) => setPieceIdentite(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-2.5"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-[#14a37f] text-white font-bold">
              Ajouter
            </button>
          </form>
        </div>
      </div>
    </LayoutProprietaire>
  );
}
