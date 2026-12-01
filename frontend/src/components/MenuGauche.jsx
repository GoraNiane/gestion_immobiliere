import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  Wallet,
  FileText,
  CreditCard,
  Settings,
  Smartphone,
} from 'lucide-react';

// Menu latéral bleu marine (#1b263b) identique à la maquette ImmoGest
export default function MenuGauche() {
  const location = useLocation();

  const liens = [
    { chemin: '/dashboard', nom: 'Tableau de bord', icone: LayoutDashboard },
    { chemin: '/biens', nom: 'Biens', icone: Building2 },
    { chemin: '/locataires', nom: 'Locataires', icone: Users },
    { chemin: '/loyers', nom: 'Loyers', icone: Wallet },
    { chemin: '/quittances', nom: 'Quittances', icone: FileText },
    { chemin: '/paiements', nom: 'Paiements', icone: CreditCard },
    { chemin: '/parametres', nom: 'Paramètres', icone: Settings },
  ];

  return (
    <aside className="w-full md:w-64 bg-[#1b263b] text-white shrink-0 flex flex-col justify-between p-4 md:min-h-screen">
      <div>
        {/* Logo ImmoGest */}
        <Link to="/" className="flex items-center gap-3 px-2 py-3 mb-5">
          <span className="w-9 h-9 rounded-xl bg-[#14a37f] flex items-center justify-center font-bold shadow">
            <Building2 className="w-5 h-5" />
          </span>
          <span className="text-lg font-extrabold tracking-tight">ImmoGest</span>
        </Link>

        {/* Liens du menu */}
        <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
          {liens.map((lien) => {
            const Icone = lien.icone;
            const estActif = location.pathname === lien.chemin;

            return (
              <Link
                key={lien.chemin}
                to={lien.chemin}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition ${
                  estActif
                    ? 'bg-[#14a37f] text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icone className="w-4 h-4 shrink-0" />
                <span>{lien.nom}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Lien pratique vers la vue mobile du locataire */}
      <div className="hidden md:block pt-5 border-t border-slate-700/60 space-y-2">
        <Link
          to="/espace-locataire"
          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-[#74d2f7]"
        >
          <Smartphone className="w-4 h-4" />
          <span>Vue Mobile Locataire</span>
        </Link>
        <Link to="/" className="block px-3.5 py-1 text-xs text-slate-400 hover:text-white">
          ← Retour à l’accueil
        </Link>
      </div>
    </aside>
  );
}
