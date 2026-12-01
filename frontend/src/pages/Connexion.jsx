import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import { connexion } from '../api';

export default function Connexion() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('proprietaire@immogest.sn');
  const [password, setPassword] = useState('password');
  const [chargement, setChargement] = useState(false);

  async function gererConnexion(e) {
    e.preventDefault();
    setChargement(true);

    const resultat = await connexion(email, password);
    setChargement(false);

    // Si c'est un locataire, on l'envoie vers son espace mobile, sinon vers le dashboard
    if (resultat.user?.role === 'locataire') {
      navigate('/espace-locataire');
    } else {
      navigate('/dashboard');
    }
  }

  return (
    <div className="min-h-screen bg-[#1b263b] flex flex-col justify-center py-12 px-4">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-3 text-white">
          <span className="w-11 h-11 rounded-xl bg-[#14a37f] flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </span>
          <span className="text-2xl font-extrabold">ImmoGest</span>
        </Link>
        <p className="mt-2 text-sm text-slate-300">Connectez-vous à votre espace</p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-6 rounded-2xl shadow-xl space-y-5">
          <form onSubmit={gererConnexion} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600">Mot de passe</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={chargement}
              className="w-full py-3 rounded-xl bg-[#14a37f] hover:bg-[#118c6d] text-white font-bold text-sm"
            >
              {chargement ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 space-y-2">
            <p className="font-bold text-[#1b263b]">Accès rapide démo :</p>
            <div className="flex flex-wrap gap-2">
              <Link to="/dashboard" className="px-3 py-1.5 rounded-lg bg-slate-100 font-semibold text-[#1b263b]">
                Espace Propriétaire (Pape Diagne)
              </Link>
              <Link to="/espace-locataire" className="px-3 py-1.5 rounded-lg bg-slate-100 font-semibold text-[#1b263b]">
                Espace Locataire (Awa Diop)
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
