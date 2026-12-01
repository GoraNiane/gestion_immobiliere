import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Accueil from './pages/Accueil';
import Connexion from './pages/Connexion';
import Dashboard from './pages/Dashboard';
import Biens from './pages/Biens';
import Locataires from './pages/Locataires';
import Loyers from './pages/Loyers';
import Quittances from './pages/Quittances';
import Paiements from './pages/Paiements';
import Parametres from './pages/Parametres';
import PortailLocataire from './pages/PortailLocataire';

// Liste de toutes les pages (routes) de l'application React
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/connexion" element={<Connexion />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/biens" element={<Biens />} />
        <Route path="/locataires" element={<Locataires />} />
        <Route path="/loyers" element={<Loyers />} />
        <Route path="/quittances" element={<Quittances />} />
        <Route path="/paiements" element={<Paiements />} />
        <Route path="/parametres" element={<Parametres />} />
        <Route path="/espace-locataire" element={<PortailLocataire />} />
      </Routes>
    </BrowserRouter>
  );
}
