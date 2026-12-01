# ImmoGest Sénégal — Projet Gestion Immobilière (Laravel + React)

Application simple de gestion locative pour le Sénégal, séparée en deux dossiers clairs :
- **`backend/`** : API Laravel (base de données MySQL, sécurité, logique métier, PDF).
- **`frontend/`** : Interface React + Tailwind CSS (écrans utilisateur et design ImmoGest).

---

## 1. Structure simple du projet (facile à expliquer)

### Dossier `backend/` (Laravel)
| Dossier / Fichier | Rôle (comment l'expliquer simplement) |
| :--- | :--- |
| `database/migrations/` | Les **6 fichiers** qui créent les tables MySQL (`users`, `biens`, `locataires`, `contrats`, `loyers`, `paiements`, `quittances`). |
| `app/Models/` | Les **7 Modèles** Eloquent (`User`, `Bien`, `Locataire`, `Contrat`, `Loyer`, `Paiement`, `Quittance`) qui représentent nos tables et leurs relations (`hasMany`, `belongsTo`). |
| `app/Http/Controllers/` | Les **6 Contrôleurs** qui contiennent le code métier : `AuthController`, `DashboardController`, `BienController`, `LocataireController`, `LoyerController`, `QuittanceController`. |
| `routes/api.php` | La liste de toutes les URLs de l'API que React appelle (`/api/connexion`, `/api/biens`, `/api/loyers`, etc.). |
| `resources/views/quittance.blade.php` | Le modèle HTML de la quittance converti en PDF grâce à **DomPDF**. |
| `database/seeders/DatabaseSeeder.php` | Remplit automatiquement la base avec des données de test sénégalaises (*Pape Diagne*, *Awa Diop*, *Studio Mermoz*, etc.). |

### Dossier `frontend/` (React)
| Fichier | Rôle (comment l'expliquer simplement) |
| :--- | :--- |
| `src/api.js` | **Le pont entre React et Laravel** : contient toutes les fonctions `axios` (`connexion`, `getBiens`, `ajouterBien`, `payerLoyer`, etc.). |
| `src/App.jsx` | Gère la navigation entre les pages avec **React Router**. |
| `src/components/MenuGauche.jsx` | Le menu bleu marine à gauche. |
| `src/components/CarteQuittance.jsx` | L'affichage visuel de la quittance de loyer. |
| `src/pages/Accueil.jsx` | La page de présentation ImmoGest. |
| `src/pages/Dashboard.jsx` | Le tableau de bord propriétaire (chiffres FCFA, graphique 6 mois, retards, derniers paiements). |
| `src/pages/Biens.jsx` | Liste et ajout des biens immobiliers. |
| `src/pages/Locataires.jsx` | Liste et ajout des locataires. |
| `src/pages/Loyers.jsx` | Liste des loyers et encaissement (complet ou partiel, Wave / Orange Money / Espèces). |
| `src/pages/Quittances.jsx` | Liste et aperçu des quittances PDF. |
| `src/pages/PortailLocataire.jsx` | Vue mobile du locataire (*Awa Diop*) pour payer par Wave / Orange Money et voir ses quittances. |

---

## 2. Comment fonctionne la communication React ↔ Laravel ?

1. L'utilisateur clique sur un bouton dans React (ex: *Ajouter un bien* dans `Biens.jsx`).
2. React appelle la fonction `ajouterBien()` dans `frontend/src/api.js`.
3. `axios` envoie une requête HTTP (`POST /api/biens`) avec le token de connexion **Sanctum**.
4. Vite transfère `/api/...` vers Laravel sur `http://localhost:8000/api/...` (grâce au proxy dans `frontend/vite.config.js`).
5. Laravel reçoit la requête dans `routes/api.php`, l'envoie à `BienController@store`, valide les données, enregistre dans MySQL et renvoie la réponse en **JSON**.
6. React reçoit le JSON et met à jour l'écran avec `useState`.

---

## 3. Comment expliquer les points clés devant un jury ?

- **Sécurité des données** : Dans chaque contrôleur Laravel, on filtre toujours avec `where('user_id', $request->user()->id)`. Un propriétaire ne peut donc jamais voir ou modifier les biens d'un autre propriétaire.
- **Un seul contrat actif par bien** : Dans `LocataireController@creerContrat`, avant de créer un contrat, on vérifie si le bien a déjà un contrat `actif`. Si oui, on renvoie une erreur `422`.
- **Paiements partiels & Quittances** : Dans `LoyerController@payer`, on utilise `DB::transaction(...)` pour enregistrer le paiement, recalculer `reste_a_payer` (`paye` si 0, sinon `partiel`) et créer la quittance numérotée `QUI-2026-XXXX` en une seule opération sûre.

---

## 4. Lancer le projet

### Lancer le Frontend React (fonctionne même sans PHP grâce au mode démo intégré)
```bash
cd frontend
npm install
npm run dev
```
Ouvrir **http://localhost:5173**

### Lancer le Backend Laravel (nécessite PHP 8.2+, Composer et MySQL)
```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan serve --port=8000
```
