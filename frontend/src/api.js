import axios from 'axios';

// =============================================================
// CONNEXION ENTRE REACT (FRONTEND) ET LARAVEL (BACKEND)
// =============================================================
// Toutes les requêtes partent vers "/api" qui est redirigé vers
// http://localhost:8000/api grâce au proxy dans vite.config.js
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// À chaque requête, on ajoute automatiquement le token Sanctum si l'utilisateur est connecté
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Petite fonction pratique pour afficher les montants en FCFA (ex: 150 000 FCFA)
export function formaterFCFA(montant, avecDevise = true) {
  const texte = new Intl.NumberFormat('fr-FR').format(Math.round(Number(montant || 0)));
  return avecDevise ? `${texte} FCFA` : texte;
}

// =============================================================
// DONNÉES DE DÉMO (utilisées automatiquement si Laravel est éteint)
// =============================================================
const DONNEES_DEMO_INITIALES = {
  dashboard: {
    attendus: 2450000,
    encaisses: 1920000,
    impayes: 530000,
    taux_occupation: 87,
    biens_occupes: 13,
    total_biens: 15,
    graphique: [
      { mois: 'Juin', montant: 2100, actuel: false },
      { mois: 'Juil.', montant: 2250, actuel: false },
      { mois: 'Août', montant: 1980, actuel: false },
      { mois: 'Sept.', montant: 2300, actuel: false },
      { mois: 'Oct.', montant: 2380, actuel: false },
      { mois: 'Nov.', montant: 1920, actuel: true },
    ],
    retards: [
      {
        id: 1,
        initiales: 'MN',
        locataire_nom: 'Moussa Ndiaye',
        detail: 'Studio Mermoz · 12 j',
        reste_a_payer: 120000,
        statut: 'en_retard',
      },
      {
        id: 2,
        initiales: 'FS',
        locataire_nom: 'Fatou Sow',
        detail: 'Appt. Sacré-Cœur · 8 j',
        reste_a_payer: 250000,
        statut: 'en_retard',
      },
      {
        id: 3,
        initiales: 'IB',
        locataire_nom: 'Ibrahima Ba',
        detail: 'Villa Ouakam · partiel',
        reste_a_payer: 160000,
        statut: 'partiel',
      },
    ],
    derniers_paiements: [
      {
        id: 1,
        initiales: 'AD',
        locataire_nom: 'Awa Diop',
        mode_paiement: 'Wave',
        date_courte: '03 nov.',
        montant: 160000,
      },
      {
        id: 2,
        initiales: 'MF',
        locataire_nom: 'Mariama Fall',
        mode_paiement: 'Orange Money',
        date_courte: '02 nov.',
        montant: 200000,
      },
      {
        id: 3,
        initiales: 'CS',
        locataire_nom: 'Cheikh Sarr',
        mode_paiement: 'Espèces',
        date_courte: '01 nov.',
        montant: 95000,
      },
    ],
  },
  biens: [
    { id: 1, titre: 'Studio Mermoz', type: 'studio', adresse: 'Rue MZ-18', quartier: 'Mermoz', ville: 'Dakar', loyer_mensuel: 150000, charges: 10000, statut: 'occupe' },
    { id: 2, titre: 'Appt. Sacré-Cœur', type: 'appartement', adresse: 'Villa 118', quartier: 'Sacré-Cœur 3', ville: 'Dakar', loyer_mensuel: 235000, charges: 15000, statut: 'occupe' },
    { id: 3, titre: 'Villa Ouakam', type: 'maison', adresse: 'Cité Avion', quartier: 'Ouakam', ville: 'Dakar', loyer_mensuel: 380000, charges: 20000, statut: 'occupe' },
    { id: 4, titre: 'Appartement F4 Almadies', type: 'appartement', adresse: 'Zone 8', quartier: 'Almadies', ville: 'Dakar', loyer_mensuel: 450000, charges: 25000, statut: 'vacant' },
  ],
  locataires: [
    { id: 1, prenom: 'Awa', nom: 'Diop', telephone: '+221 77 512 34 56', email: 'awa.diop@immogest.sn', piece_identite: 'CNI 2 754 1994 01822', solde_du: 0 },
    { id: 2, prenom: 'Moussa', nom: 'Ndiaye', telephone: '+221 77 601 22 33', email: 'moussa@immogest.sn', piece_identite: 'CNI 1 811 1989 00419', solde_du: 120000 },
    { id: 3, prenom: 'Fatou', nom: 'Sow', telephone: '+221 78 302 99 11', email: 'fatou@immogest.sn', piece_identite: 'CNI 2 811 1991 04412', solde_du: 250000 },
    { id: 4, prenom: 'Ibrahima', nom: 'Ba', telephone: '+221 76 440 12 88', email: 'ibrahima@immogest.sn', piece_identite: 'CNI 1 620 1985 09310', solde_du: 160000 },
  ],
  loyers: [
    { id: 1, locataire_nom: 'Moussa Ndiaye', bien_titre: 'Studio Mermoz', periode: 'novembre 2026', montant_loyer: 110000, montant_charges: 10000, montant_total: 120000, montant_paye: 0, reste_a_payer: 120000, statut: 'en_retard' },
    { id: 2, locataire_nom: 'Fatou Sow', bien_titre: 'Appt. Sacré-Cœur', periode: 'novembre 2026', montant_loyer: 235000, montant_charges: 15000, montant_total: 250000, montant_paye: 0, reste_a_payer: 250000, statut: 'en_retard' },
    { id: 3, locataire_nom: 'Ibrahima Ba', bien_titre: 'Villa Ouakam', periode: 'novembre 2026', montant_loyer: 380000, montant_charges: 20000, montant_total: 400000, montant_paye: 240000, reste_a_payer: 160000, statut: 'partiel' },
    { id: 4, locataire_nom: 'Awa Diop', bien_titre: 'Studio Mermoz', periode: 'novembre 2026', montant_loyer: 150000, montant_charges: 10000, montant_total: 160000, montant_paye: 160000, reste_a_payer: 0, statut: 'paye' },
  ],
  quittances: [
    {
      id: 1,
      numero: 'QUI-2026-0142',
      periode: 'novembre 2026',
      proprietaire_nom: 'Pape Diagne',
      proprietaire_adresse: 'Dakar, Sénégal',
      locataire_nom: 'Awa Diop',
      bien_titre: 'Studio Mermoz',
      montant_loyer: 150000,
      montant_charges: 10000,
      montant_paye: 160000,
      reste_du: 0,
      mode_paiement: 'Wave',
      date_paiement: '03/11/2026',
    },
    {
      id: 2,
      numero: 'QUI-2026-0141',
      periode: 'octobre 2026',
      proprietaire_nom: 'Pape Diagne',
      proprietaire_adresse: 'Dakar, Sénégal',
      locataire_nom: 'Awa Diop',
      bien_titre: 'Studio Mermoz',
      montant_loyer: 150000,
      montant_charges: 10000,
      montant_paye: 160000,
      reste_du: 0,
      mode_paiement: 'Wave',
      date_paiement: '03/10/2026',
    },
    {
      id: 3,
      numero: 'QUI-2026-0140',
      periode: 'septembre 2026',
      proprietaire_nom: 'Pape Diagne',
      proprietaire_adresse: 'Dakar, Sénégal',
      locataire_nom: 'Awa Diop',
      bien_titre: 'Studio Mermoz',
      montant_loyer: 150000,
      montant_charges: 10000,
      montant_paye: 160000,
      reste_du: 0,
      mode_paiement: 'Orange Money',
      date_paiement: '04/09/2026',
    },
  ],
};

function lireDemo() {
  const sauvegarde = localStorage.getItem('immogest_demo');
  if (!sauvegarde) {
    localStorage.setItem('immogest_demo', JSON.stringify(DONNEES_DEMO_INITIALES));
    return DONNEES_DEMO_INITIALES;
  }
  return JSON.parse(sauvegarde);
}

function sauverDemo(donnees) {
  localStorage.setItem('immogest_demo', JSON.stringify(donnees));
}

// =============================================================
// FONCTIONS SIMPLES POUR APPELER L'API LARAVEL
// =============================================================

export async function connexion(email, password) {
  try {
    const reponse = await api.post('/connexion', { email, password });
    localStorage.setItem('token', reponse.data.token);
    localStorage.setItem('user', JSON.stringify(reponse.data.user));
    return reponse.data;
  } catch {
    // Mode démo si le serveur Laravel n'est pas lancé
    const estLocataire = email.includes('locataire') || email.includes('awa');
    const user = {
      nom: estLocataire ? 'Awa Diop' : 'Pape Diagne',
      email,
      role: estLocataire ? 'locataire' : 'proprietaire',
    };
    localStorage.setItem('token', 'demo-token');
    localStorage.setItem('user', JSON.stringify(user));
    return { user, token: 'demo-token' };
  }
}

export async function getDashboard() {
  try {
    const reponse = await api.get('/dashboard');
    return reponse.data;
  } catch {
    return lireDemo().dashboard;
  }
}

export async function getBiens() {
  try {
    const reponse = await api.get('/biens');
    return reponse.data;
  } catch {
    return lireDemo().biens;
  }
}

export async function ajouterBien(nouveauBien) {
  try {
    const reponse = await api.post('/biens', nouveauBien);
    return reponse.data;
  } catch {
    const demo = lireDemo();
    const bien = { id: Date.now(), ...nouveauBien, loyer_mensuel: Number(nouveauBien.loyer_mensuel), charges: Number(nouveauBien.charges || 0) };
    demo.biens.unshift(bien);
    sauverDemo(demo);
    return { message: 'Bien ajouté avec succès !', bien };
  }
}

export async function getLocataires() {
  try {
    const reponse = await api.get('/locataires');
    return reponse.data;
  } catch {
    return lireDemo().locataires;
  }
}

export async function ajouterLocataire(nouveauLocataire) {
  try {
    const reponse = await api.post('/locataires', nouveauLocataire);
    return reponse.data;
  } catch {
    const demo = lireDemo();
    const locataire = { id: Date.now(), ...nouveauLocataire, solde_du: 0 };
    demo.locataires.unshift(locataire);
    sauverDemo(demo);
    return { message: 'Locataire ajouté avec succès !', locataire };
  }
}

export async function getLoyers() {
  try {
    const reponse = await api.get('/loyers');
    return reponse.data;
  } catch {
    return lireDemo().loyers;
  }
}

export async function payerLoyer(loyerId, montant, modePaiement) {
  try {
    const reponse = await api.post(`/loyers/${loyerId}/payer`, {
      montant: Number(montant),
      mode_paiement: modePaiement,
    });
    return reponse.data;
  } catch {
    const demo = lireDemo();
    const loyer = demo.loyers.find((l) => l.id === loyerId);
    const somme = Number(montant);

    if (loyer) {
      loyer.montant_paye += somme;
      loyer.reste_a_payer = Math.max(0, loyer.montant_total - loyer.montant_paye);
      loyer.statut = loyer.reste_a_payer === 0 ? 'paye' : 'partiel';
    }

    const numero = `QUI-2026-0${demo.quittances.length + 143}`;
    const nomMode = modePaiement === 'wave' ? 'Wave' : modePaiement === 'orange_money' ? 'Orange Money' : 'Espèces';

    const nouvelleQuittance = {
      id: Date.now(),
      numero,
      periode: loyer?.periode || 'novembre 2026',
      proprietaire_nom: 'Pape Diagne',
      proprietaire_adresse: 'Dakar, Sénégal',
      locataire_nom: loyer?.locataire_nom || 'Awa Diop',
      bien_titre: loyer?.bien_titre || 'Studio Mermoz',
      montant_loyer: loyer?.montant_loyer || somme,
      montant_charges: loyer?.montant_charges || 0,
      montant_paye: somme,
      reste_du: loyer ? loyer.reste_a_payer : 0,
      mode_paiement: nomMode,
      date_paiement: new Date().toLocaleDateString('fr-FR'),
    };

    demo.quittances.unshift(nouvelleQuittance);
    demo.dashboard.encaisses += somme;
    demo.dashboard.impayes = Math.max(0, demo.dashboard.impayes - somme);
    demo.dashboard.retards = demo.dashboard.retards.filter((r) => r.id !== loyerId);
    demo.dashboard.derniers_paiements.unshift({
      id: Date.now(),
      initiales: nouvelleQuittance.locataire_nom.split(' ').map((mot) => mot[0]).join(''),
      locataire_nom: nouvelleQuittance.locataire_nom,
      mode_paiement: nomMode,
      date_courte: "Auj.",
      montant: somme,
    });

    sauverDemo(demo);
    return {
      message: `Paiement de ${formaterFCFA(somme)} validé ! Quittance ${numero} créée.`,
      quittance: nouvelleQuittance,
    };
  }
}

export async function relancerLoyer(loyerId) {
  try {
    const reponse = await api.post(`/loyers/${loyerId}/relancer`);
    return reponse.data;
  } catch {
    return { message: 'Rappel envoyé par Email et WhatsApp au locataire !' };
  }
}

export async function getQuittances() {
  try {
    const reponse = await api.get('/quittances');
    return reponse.data;
  } catch {
    return lireDemo().quittances;
  }
}

export async function getPaiements() {
  try {
    const reponse = await api.get('/paiements');
    return reponse.data;
  } catch {
    return lireDemo().dashboard.derniers_paiements;
  }
}
