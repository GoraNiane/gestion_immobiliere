import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  LayoutGrid,
  PlayCircle,
  Smartphone,
  User,
  Rocket,
  ArrowRight,
  Play,
  ShieldCheck,
  Lock,
  Headphones,
  Zap,
  BarChart3,
  CheckCircle2,
  Clock,
  PieChart,
  FileText,
  ChevronRight,
  ArrowUp,
  Building2,
  CalendarCheck,
  LayoutDashboard,
} from 'lucide-react';

// Page d'accueil ImmoGest (nouveau design moderne vert émeraude)
export default function Accueil() {
  // Liste des 3 locataires affichés dans la carte d'aperçu à droite
  const apercuLocataires = [
    {
      nom: 'Awa Diop',
      logement: 'Appartement A1',
      initiales: 'AD',
      avatarBg: 'bg-sky-100 text-sky-900',
      statut: 'Payé',
      badgeStyle: 'bg-[#e2f8ee] text-[#118a4e]',
      icone: 'paye',
    },
    {
      nom: 'Fatou Sow',
      logement: 'Studio B2',
      initiales: 'FS',
      avatarBg: 'bg-orange-100 text-orange-900',
      statut: 'En retard',
      badgeStyle: 'bg-[#fee2e2] text-[#c53030]',
      icone: 'retard',
    },
    {
      nom: 'Ibrahima Ba',
      logement: 'Villa C1',
      initiales: 'IB',
      avatarBg: 'bg-amber-100 text-amber-900',
      statut: 'Partiel',
      badgeStyle: 'bg-[#fef3c7] text-[#b45309]',
      icone: 'partiel',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#1e293b] flex flex-col">
      {/* ========================================================= */}
      {/* 1. BARRE DE NAVIGATION BLANCHE (Logo + Liens + Boutons)   */}
      {/* ========================================================= */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          {/* Logo ImmoGest + Slogan */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-3">
              {/* Icône maison verte avec immeuble */}
              <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center text-[#0e8a4b]">
                <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none">
                  <path
                    d="M5 19L20 6L35 19"
                    stroke="#0e8a4b"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 17V33H31V17"
                    stroke="#0e8a4b"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <rect x="14" y="21" width="4" height="5" rx="0.8" fill="#0e8a4b" />
                  <rect x="22" y="21" width="4" height="5" rx="0.8" fill="#0e8a4b" />
                  <path d="M18 33V28H22V33" stroke="#0e8a4b" strokeWidth="2.2" />
                </svg>
              </div>
              <div>
                <span className="block text-2xl font-extrabold text-[#111827] leading-none tracking-tight">
                  ImmoGest
                </span>
                <span className="block text-[11px] font-medium text-slate-500 mt-0.5">
                  Gérez. Simplifiez. Développez.
                </span>
              </div>
            </Link>

            {/* Séparateur vertical */}
            <div className="hidden lg:block h-8 w-px bg-slate-200" />

            {/* Menu de navigation avec icônes */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold">
              <a
                href="#accueil"
                className="flex items-center gap-2 text-[#0e8a4b] border-b-2 border-[#0e8a4b] py-2"
              >
                <Home className="w-4 h-4" />
                <span>Accueil</span>
              </a>
              <a
                href="#fonctionnalites"
                className="flex items-center gap-2 text-slate-700 hover:text-[#0e8a4b] py-2 transition"
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Fonctionnalités</span>
              </a>
              <a
                href="#comment-ca-marche"
                className="flex items-center gap-2 text-slate-700 hover:text-[#0e8a4b] py-2 transition"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Comment ça marche</span>
              </a>
              <a
                href="#paiement-mobile"
                className="flex items-center gap-2 text-slate-700 hover:text-[#0e8a4b] py-2 transition"
              >
                <Smartphone className="w-4 h-4" />
                <span>Paiement mobile</span>
              </a>
            </nav>
          </div>

          {/* Boutons Se connecter & Commencer */}
          <div className="flex items-center gap-3">
            <Link
              to="/connexion"
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold transition"
            >
              <User className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline">Se connecter</span>
            </Link>

            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#139c58] to-[#0b7a42] hover:opacity-95 text-white text-sm font-bold shadow-md transition"
            >
              <Rocket className="w-4 h-4" />
              <span>Commencer</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* ========================================================= */}
      {/* 2. SECTION HERO AVEC PHOTO IMMEUBLE + DÉGRADÉ VERT FONCÉ  */}
      {/* ========================================================= */}
      <section id="accueil" className="relative overflow-hidden bg-[#032c19]">
        {/* Photo de l'immeuble moderne en arrière-plan */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/hero-immeuble.jpg')" }}
        />

        {/* Dégradé vert foncé à gauche pour une lisibilité parfaite du texte */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(102deg, rgba(2, 42, 23, 0.98) 0%, rgba(4, 59, 32, 0.94) 44%, rgba(7, 89, 48, 0.45) 66%, rgba(10, 60, 35, 0.18) 100%)',
          }}
        />

        {/* Courbe décorative verte en bas à gauche comme sur la maquette */}
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-[480px] h-[220px] rounded-full bg-[#10b981]/20 blur-2xl" />

        {/* Contenu principal du Hero */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-28 lg:pt-16 lg:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Colonne gauche : Texte + Boutons */}
            <div className="lg:col-span-7 text-white space-y-6">
              {/* Badge Sénégal */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0e5a34]/90 border border-emerald-400/30 text-xs sm:text-sm font-semibold text-emerald-50 shadow-sm">
                <Zap className="w-4 h-4 text-lime-300 fill-lime-300" />
                <span>Gestion locative au Sénégal</span>
                {/* Drapeau du Sénégal */}
                <span className="inline-flex w-5 h-3.5 rounded-[2px] overflow-hidden shadow-sm border border-white/20">
                  <span className="w-1/3 h-full bg-[#00853f]" />
                  <span className="w-1/3 h-full bg-[#fdef42] flex items-center justify-center text-[7px] text-[#00853f] font-bold">
                    ★
                  </span>
                  <span className="w-1/3 h-full bg-[#e31b23]" />
                </span>
              </div>

              {/* Grand Titre avec WhatsApp en vert vif souligné */}
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.12] tracking-tight">
                Gérez vos loyers sans
                <br />
                cahier ni{' '}
                <span className="relative inline-block text-[#29e067]">
                  WhatsApp
                  {/* Soulignement courbé vert sous WhatsApp */}
                  <svg
                    viewBox="0 0 240 16"
                    className="absolute -bottom-2 left-0 w-full h-3.5 text-[#29e067]"
                    fill="none"
                  >
                    <path
                      d="M4 11C55 3 155 2 236 10"
                      stroke="currentColor"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              {/* Sous-titre */}
              <p className="text-emerald-50/90 text-base sm:text-lg leading-relaxed max-w-xl pt-1">
                Biens, locataires, loyers et quittances PDF automatiques,
                <br className="hidden sm:inline" /> au même endroit. Sachez en un coup d’œil qui a
                payé et qui est en retard.
              </p>

              {/* Deux boutons CTA arrondis */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/connexion"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#16b864] to-[#109950] hover:brightness-105 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-950/40 transition"
                >
                  <Rocket className="w-4 h-4" />
                  <span>Créer mon compte</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-black/25 hover:bg-black/40 border border-white/35 backdrop-blur-sm text-white font-semibold text-sm sm:text-base transition"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Voir la démo</span>
                </Link>
              </div>

              {/* 3 éléments de confiance en bas du Hero */}
              <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-emerald-100/90 font-medium">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#4ade80]" />
                  Paiement par Wave et Orange Money
                </span>
                <span className="hidden sm:inline text-emerald-500/50">|</span>
                <span className="inline-flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#4ade80]" />
                  Données sécurisées
                </span>
                <span className="hidden sm:inline text-emerald-500/50">|</span>
                <span className="inline-flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-[#4ade80]" />
                  Support au Sénégal
                </span>
              </div>
            </div>

            {/* Colonne droite : Carte blanche flottante "Encaissés ce mois" */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="bg-white/95 backdrop-blur-md text-[#1e293b] rounded-3xl p-6 sm:p-7 shadow-2xl border border-white/80 w-full max-w-[410px] space-y-5">
                {/* En-tête de la carte : Montant + Badge +12% */}
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <BarChart3 className="w-4 h-4 text-[#0e8a4b]" />
                      <span>Encaissés ce mois</span>
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold text-[#0b7a42] tracking-tight">
                        1 920 000
                      </span>
                      <span className="text-sm font-bold text-slate-500">FCFA</span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#e2f8ee] text-[#0b7a42] text-xs font-extrabold">
                    <ArrowUp className="w-3.5 h-3.5" />
                    +12%
                  </span>
                </div>

                {/* Barre de progression verte */}
                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#16b864] to-[#0e8a4b] rounded-full w-[78%]" />
                </div>

                {/* Liste des 3 locataires avec avatars & badges */}
                <div className="divide-y divide-slate-100">
                  {apercuLocataires.map((loc) => (
                    <div key={loc.nom} className="py-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-10 h-10 rounded-full font-bold text-xs flex items-center justify-center shrink-0 ring-2 ring-slate-100 ${loc.avatarBg}`}
                        >
                          {loc.initiales}
                        </span>
                        <div>
                          <p className="font-bold text-sm text-slate-900 leading-tight">{loc.nom}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{loc.logement}</p>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold ${loc.badgeStyle}`}
                      >
                        {loc.icone === 'paye' && <CheckCircle2 className="w-3.5 h-3.5" />}
                        {loc.icone === 'retard' && <Clock className="w-3.5 h-3.5" />}
                        {loc.icone === 'partiel' && <PieChart className="w-3.5 h-3.5" />}
                        {loc.statut}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Bouton bas de carte : Générer vos quittances PDF en 1 clic */}
                <Link
                  to="/quittances"
                  className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-[#e8f7f0] hover:bg-[#d7f1e5] text-[#0c6b3a] text-xs sm:text-sm font-bold transition"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileText className="w-4 h-4 text-[#0e8a4b]" />
                    Générer vos quittances PDF en 1 clic
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. BARRE BLANCHE FLOTTANTE DES 4 AVANTAGES (en bas hero)  */}
      {/* ========================================================= */}
      <div className="relative z-20 max-w-6xl w-full mx-auto px-4 sm:px-6 -mt-12">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-200">
          <div className="flex items-center gap-4 lg:px-5">
            <Zap className="w-7 h-7 text-[#0e8a4b] fill-[#0e8a4b] shrink-0" />
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">Simple & Rapide</h3>
              <p className="text-xs text-slate-500 mt-0.5">En quelques clics</p>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:px-5">
            <BarChart3 className="w-7 h-7 text-[#0e8a4b] shrink-0" />
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">Suivi en temps réel</h3>
              <p className="text-xs text-slate-500 mt-0.5">Vos finances à portée de main</p>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:px-5">
            <ShieldCheck className="w-7 h-7 text-[#0e8a4b] shrink-0" />
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">Sécurisé & Fiable</h3>
              <p className="text-xs text-slate-500 mt-0.5">Vos données protégées</p>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:px-5">
            <Headphones className="w-7 h-7 text-[#0e8a4b] shrink-0" />
            <div>
              <h3 className="font-extrabold text-sm text-slate-900">Assistance Locale</h3>
              <p className="text-xs text-slate-500 mt-0.5">Toujours à vos côtés</p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. SECTION FONCTIONNALITÉS                                */}
      {/* ========================================================= */}
      <section id="fonctionnalites" className="py-16 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827]">
            Tout ce qu’il faut pour gérer vos biens
          </h2>
          <p className="mt-2 text-slate-500 text-sm sm:text-base">
            Fini les oublis, les erreurs de calcul et les litiges.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#e8f7f0] text-[#0e8a4b] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#111827]">Biens centralisés</h3>
            <p className="text-sm text-slate-500">Maisons, appartements, studios : occupés ou vacants.</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#e8f7f0] text-[#0e8a4b] flex items-center justify-center">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#111827]">Suivi des loyers</h3>
            <p className="text-sm text-slate-500">Payés, partiels, en retard, avec rappels automatiques.</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#e8f7f0] text-[#0e8a4b] flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#111827]">Quittances PDF</h3>
            <p className="text-sm text-slate-500">Générées à chaque paiement, sans rien écrire à la main.</p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-3 shadow-sm">
            <div className="w-11 h-11 rounded-xl bg-[#e8f7f0] text-[#0e8a4b] flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-[#111827]">Tableau de bord</h3>
            <p className="text-sm text-slate-500">Encaissements, occupation et impayés en un coup d’œil.</p>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. COMMENT ÇA MARCHE & PAIEMENT MOBILE                    */}
      {/* ========================================================= */}
      <section id="comment-ca-marche" className="bg-white py-14 border-y border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-extrabold text-center text-[#111827] mb-10">
            Comment ça marche
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4">
              <span className="w-9 h-9 rounded-full bg-[#0e8a4b] text-white font-bold text-sm flex items-center justify-center shrink-0">
                1
              </span>
              <div>
                <h3 className="font-bold text-[#111827]">Ajoutez vos biens</h3>
                <p className="text-sm text-slate-500 mt-1">Adresse, loyer, locataire et contrat.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-9 h-9 rounded-full bg-[#0e8a4b] text-white font-bold text-sm flex items-center justify-center shrink-0">
                2
              </span>
              <div>
                <h3 className="font-bold text-[#111827]">Encaissez les loyers</h3>
                <p className="text-sm text-slate-500 mt-1">En ligne ou en espèces, partiel accepté.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="w-9 h-9 rounded-full bg-[#0e8a4b] text-white font-bold text-sm flex items-center justify-center shrink-0">
                3
              </span>
              <div>
                <h3 className="font-bold text-[#111827]">La quittance part seule</h3>
                <p className="text-sm text-slate-500 mt-1">PDF généré et envoyé au locataire.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="paiement-mobile"
        className="py-12 max-w-6xl mx-auto px-4 sm:px-6 w-full flex flex-col sm:flex-row items-center justify-between gap-6"
      >
        <div>
          <h3 className="text-xl font-extrabold text-[#111827]">
            Payez et encaissez avec Wave et Orange Money
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Le paiement est rapproché automatiquement de l’échéance concernée.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/espace-locataire"
            className="px-6 py-3 rounded-xl bg-[#74d2f7] text-[#0f172a] font-bold text-sm shadow-sm hover:opacity-90"
          >
            Wave
          </Link>
          <Link
            to="/espace-locataire"
            className="px-6 py-3 rounded-xl bg-[#ff7900] text-[#0f172a] font-bold text-sm shadow-sm hover:opacity-90"
          >
            Orange Money
          </Link>
        </div>
      </section>

      {/* Pied de page */}
      <footer className="bg-[#032c19] text-emerald-100/80 text-xs py-6 px-4 sm:px-6 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>ImmoGest · Projet Laravel & React, ISEP-AT</span>
          <div className="flex gap-4">
            <Link to="/dashboard" className="hover:text-white">
              Tableau de bord Propriétaire
            </Link>
            <span>·</span>
            <Link to="/espace-locataire" className="hover:text-white">
              Portail Mobile Locataire
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
