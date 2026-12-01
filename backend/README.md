# SunuImmo Sénégal — Gestion Immobilière Locative (Laravel)

Application web complète de **gestion immobilière locative adaptée au marché sénégalais** : centralisation des biens et locataires, suivi des loyers en **FCFA**, gestion des paiements complets et partiels, génération automatique des **quittances PDF** (`DomPDF`), paiement mobile **Wave** et **Orange Money** (avec Webhooks HMAC et mode Sandbox), rappels automatiques (`Queues` + `Scheduler`) et tableau de bord propriétaire.

---

## 1. Fonctionnalités clés

- **Multi-rôles sécurisé (`Policies`, `Gates`, `RoleMiddleware`)** :
  - **Administrateur** : supervise tous les comptes utilisateurs et leur activation.
  - **Propriétaire / Gestionnaire** : gère uniquement son propre portefeuille (biens, locataires, baux, loyers, quittances).
  - **Locataire** : portail dédié pour consulter ses échéances, payer par **Wave / Orange Money** et télécharger ses quittances PDF.
- **Biens immobiliers** : Maisons/Villas, Appartements, Studios à Dakar, Thiès, Mbour, etc., loyer et charges en FCFA, photos, statuts (`vacant`, `occupe`, `en_travaux`), filtres et recherche.
- **Locataires & Contrats (Baux)** : Fiche complète (téléphone sénégalais `+221`, WhatsApp, CNI CEDEAO / Passeport), caution, jour d'échéance. **Règle métier stricte** : un bien ne peut avoir qu'un seul contrat actif à la fois (garantie par validation + verrouillage transactionnel `lockForUpdate()`).
- **Loyers & Paiements partiels** : Génération automatique des échéances mensuelles, prise en charge des acomptes/paiements partiels, calcul automatique du solde restant dû par échéance et par locataire, détection automatique des retards (`en_retard`).
- **Quittances PDF automatiques** : Numérotation séquentielle unique (`QUIT-2026-00001`), distinction automatique *Quittance de loyer* vs *Reçu de paiement partiel*, signature/cachet du bailleur, téléchargement PDF, envoi par **Email** et partage **WhatsApp** en 1 clic.
- **Paiement Mobile (Wave & Orange Money)** : Interface `PaymentGateway`, mode Sandbox de simulation intégré pour le développement, Webhooks sécurisés par signature HMAC (`Wave-Signature`, `X-Orange-Signature`) et idempotence stricte.
- **Rappels automatiques (`database` Queue + Task Scheduler)** : Relances avant échéance (J-3) et relances de retard par Email et WhatsApp/SMS, avec journalisation dans `notification_logs`.

---

## 2. Prérequis & Installation

- **PHP** >= 8.2
- **Composer**
- **MySQL** >= 8.0

```bash
# 1. Installer les dépendances PHP (dont Laravel Breeze et barryvdh/laravel-dompdf)
composer install

# 2. Copier le fichier d'environnement et générer la clé d'application
cp .env.example .env
php artisan key:generate

# 3. Configurer vos accès MySQL dans le fichier .env puis lancer les migrations et les données de démo sénégalaises
php artisan migrate --seed

# 4. Créer le lien symbolique pour le stockage public (quittances PDF, signatures, photos)
php artisan storage:link

# 5. Démarrer le serveur de développement
php artisan serve
```

---

## 3. Comptes de démonstration (créés par `db:seed`)

Tous les comptes utilisent le mot de passe : `password`

| Rôle | Email | Description |
| :--- | :--- | :--- |
| **Propriétaire** | `proprietaire@sunuimmo.sn` | El Hadji Malick Sylla (SCI Teranga Immobilier) — 5 biens à Dakar, 3 baux actifs, paiements Wave/OM et quittances |
| **Locataire** | `locataire@sunuimmo.sn` | Moussa Ndoye — Portail locataire (paiement mobile & téléchargement quittances) |
| **Second Propriétaire** | `binta@sunuimmo.sn` | Sokhna Binta Diallo (Thiès) — Permet de vérifier l'isolation des données |
| **Administrateur** | `admin@sunuimmo.sn` | Administration générale des comptes |

---

## 4. Configuration `.env` (Wave, Orange Money & Queues)

```dotenv
QUEUE_CONNECTION=database

# Wave Sénégal (mettre WAVE_SANDBOX=false en production)
WAVE_SANDBOX=true
WAVE_BASE_URL=https://api.wave.com/v1
WAVE_API_KEY=votre_cle_api_wave
WAVE_WEBHOOK_SECRET=votre_secret_hmac_wave

# Orange Money Sénégal (mettre ORANGE_MONEY_SANDBOX=false en production)
ORANGE_MONEY_SANDBOX=true
ORANGE_MONEY_BASE_URL=https://api.orange-sonatel.com/api/eWallet/v1
ORANGE_MONEY_MERCHANT_KEY=votre_merchant_key
ORANGE_MONEY_API_TOKEN=votre_token_om
ORANGE_MONEY_WEBHOOK_SECRET=votre_secret_hmac_om
```

---

## 5. Commandes Artisan & Automatisation (Queues / Scheduler)

```bash
# Générer manuellement les échéances mensuelles de tous les contrats actifs
php artisan rents:generate-invoices

# Mettre en file d'attente les rappels avant échéance (J-3) et les relances d'impayés/retards
php artisan rents:send-reminders

# Lancer le worker de files d'attente (driver database)
php artisan queue:work

# Lancer le planificateur de tâches Laravel (Task Scheduler)
php artisan schedule:work

# Exécuter la suite de tests Feature (Auth, Policies, Baux, Paiements partiels, Quittances PDF, Webhooks HMAC)
php artisan test
```

