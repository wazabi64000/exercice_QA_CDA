# ComptaManager — Cours Playwright orienté projet

Application de gestion comptable (React + Express + MySQL) utilisée comme support de formation Playwright.

## Sidebar thématique

- [1. Environnement et accès](#1-environnement-et-accès)
- [2. Démarrage du projet](#2-démarrage-du-projet)
- [3. Parcours Playwright de A à Z](#3-parcours-playwright-de-a-à-z)
- [4. Architecture fonctionnelle ComptaManager](#4-architecture-fonctionnelle-comptamanager)
- [5. Cartographie UI: pages navigation ids classes](#5-cartographie-ui-pages-navigation-ids-classes)
- [6. Thématiques de tests](#6-thématiques-de-tests)
- [7. API et rôles](#7-api-et-rôles)
- [8. Artefacts de debug](#8-artefacts-de-debug)
- [9. Parcours pédagogique recommandé](#9-parcours-pédagogique-recommandé)

---

## 1. Environnement et accès

- Application de recette: [https://exercice-qa-cda.vercel.app/](https://exercice-qa-cda.vercel.app/)
- Health API: `https://exercice-qa-cda.vercel.app/_/backend/api/health`
- Front local: `http://localhost:5180`
- API locale: `http://localhost:3001/api/health`

### Comptes de démonstration

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Administrateur | admin@compta.local | admin123 |
| Comptable | comptable@compta.local | comptable123 |
| Lecteur | lecteur@compta.local | lecteur123 |

---

## 2. Démarrage du projet

### Installation locale du projet complet

```bash
cp .env.example .env
npm run install:all
npm run db:up
npm run db:migrate
npx playwright install chromium
npm run dev
```

### Structure du repository

```text
project/
├── backend/           API Express + MySQL
├── frontend/          Application React ComptaManager
├── database/          Schéma SQL et init
├── tests-exemples/    Modèles Playwright
├── exercices/         Énoncés à implémenter
├── docs/tests/        Cours complet par thématique
└── README.md          Page d'accueil (ce document)
```

---

## 3. Parcours Playwright de A à Z

Cette section intègre l'approche du cheatsheet en la reliant à ce projet.

### 3.1 Initialiser Playwright dans un nouveau projet

```bash
npm init playwright@latest
```

Points générés par défaut:
- dossier `tests/`
- fichier `playwright.config.*`
- tests d'exemple
- installation navigateurs

### 3.2 Comprendre les briques principales

| Brique | Rôle |
|--------|------|
| `test()` | Déclare un scénario |
| `expect()` | Déclare les assertions |
| `page.goto()` | Ouvre une URL |
| `locator()` / `getBy*()` | Cible les éléments UI |
| `beforeEach()` | Prépare un contexte commun |
| `request` | Teste l'API sans UI |

### 3.3 Exécuter les tests

```bash
# Exemples du projet
npx playwright test tests-exemples/login.spec.js

# Dossier tests personnel (à créer)
npx playwright test tests/

# Recette Vercel
BASE_URL=https://exercice-qa-cda.vercel.app npx playwright test tests/
```

### 3.4 Sélecteurs: ordre méthodique recommandé

1. `getByRole` (fiable et accessible)
2. `getByLabel` (formulaires)
3. `getByPlaceholder`
4. `getByText` (si texte stable)
5. `getByTestId` (quand nécessaire)
6. `locator('.class')` / `locator('#id')` en dernier recours

### 3.5 Actions UI essentielles

`fill`, `click`, `check`, `uncheck`, `selectOption`, `hover`.

### 3.6 Assertions essentielles

`toBeVisible`, `toHaveText`, `toHaveValue`, `toHaveURL`.

---

## 4. Architecture fonctionnelle ComptaManager

### Routes frontend

| Route | Accès | Description |
|------|------|-------------|
| `/login` | Public | Authentification |
| `/dashboard` | Auth | Tableau de bord |
| `/invoices` | Auth | Factures (CRUD selon rôle) |
| `/expenses` | Auth | Dépenses (CRUD selon rôle) |
| `/reports` | Auth | Rapports agrégés |
| `/users` | Admin | Gestion utilisateurs |

### Règles de rôle

| Action | Admin | Comptable | Lecteur |
|--------|-------|-----------|---------|
| Lire dashboard/factures/dépenses/rapports | Oui | Oui | Oui |
| Écrire factures/dépenses | Oui | Oui | Non |
| Gérer utilisateurs | Oui | Non | Non |

---

## 5. Cartographie UI: pages navigation ids classes

### Navigation globale

| Élément | `data-testid` |
|--------|----------------|
| Titre app | `app-title` |
| Menu dashboard | `nav-dashboard` |
| Menu factures | `nav-invoices` |
| Menu dépenses | `nav-expenses` |
| Menu rapports | `nav-reports` |
| Menu utilisateurs | `nav-users` |
| Infos user | `user-info` |
| Déconnexion | `logout-button` |
| Bandeau lecture seule | `read-only-banner` |

### Login

| Élément | `data-testid` |
|--------|----------------|
| Titre | `login-title` |
| Erreur | `login-error` |
| Email | `login-email` |
| Mot de passe | `login-password` |
| Submit | `login-submit` |

### Dashboard

| Élément | `data-testid` |
|--------|----------------|
| Chargement | `dashboard-loading` |
| Titre page | `page-title` |
| Nb factures | `stat-invoice-count` |
| Total facturé | `stat-total-invoiced` |
| Total dépenses | `stat-total-expenses` |
| Profit | `stat-profit` |

### Factures

| Élément | `data-testid` |
|--------|----------------|
| Recherche | `invoice-search` |
| Filtre statut | `invoice-status-filter` |
| Formulaire | `invoice-form` |
| Champs | `invoice-number`, `invoice-client`, `invoice-date`, `invoice-amount`, `invoice-status` |
| Submit | `invoice-submit` |
| Tableau | `invoices-table` |
| Ligne | `invoice-row-{id}` |
| Actions | `invoice-edit-{id}`, `invoice-delete-{id}` |

### Dépenses

| Élément | `data-testid` |
|--------|----------------|
| Formulaire | `expense-form` |
| Champs | `expense-label`, `expense-category`, `expense-date`, `expense-amount` |
| Submit | `expense-submit` |
| Tableau | `expenses-table` |
| Ligne | `expense-row-{id}` |
| Actions | `expense-edit-{id}`, `expense-delete-{id}` |

### Utilisateurs

| Élément | `data-testid` |
|--------|----------------|
| Formulaire | `user-form` |
| Champs | `user-email`, `user-password`, `user-fullname`, `user-role` |
| Submit | `user-submit` |
| Tableau | `users-table` |
| Ligne | `user-row-{id}` |
| Actions | `user-edit-{id}`, `user-delete-{id}` |

### Classes CSS et IDs HTML

- Le projet utilise majoritairement Bootstrap (`navbar`, `card`, `form-control`, `btn`, etc.)
- Pour les tests, privilégier d'abord les sélecteurs métier (`getByRole`, `getByLabel`, `data-testid`) plutôt que les classes CSS.
- Utiliser les classes uniquement quand aucune cible sémantique stable n'existe.

---

## 6. Thématiques de tests

1. Authentification: connexion, erreur, déconnexion, session expirée
2. Navigation: menus, redirections, pages inexistantes
3. Rôles: Admin/Comptable/Lecteur
4. Factures: création, modification, suppression, recherche, filtrage
5. Dépenses: création, modification, suppression
6. Utilisateurs: CRUD admin
7. API: health, auth, endpoints protégés, codes HTTP
8. Validation: champs obligatoires, formats, doublons
9. Sécurité: 401/403, accès direct URL, token
10. Responsive + accessibilité

---

## 7. API et rôles

Base Vercel: `/_/backend/api`

| Endpoint | Méthode | Auth | Rôle minimum |
|----------|---------|------|--------------|
| `/health` | GET | Non | Public |
| `/auth/login` | POST | Non | Public |
| `/auth/me` | GET | Oui | Lecteur |
| `/dashboard/stats` | GET | Oui | Lecteur |
| `/invoices` | GET | Oui | Lecteur |
| `/invoices` | POST | Oui | Comptable |
| `/expenses` | POST | Oui | Comptable |
| `/users` | GET/POST/... | Oui | Administrateur |

Codes fréquents:
- `200` succès lecture
- `201` création
- `400` validation
- `401` non authentifié
- `403` rôle insuffisant
- `404` ressource absente
- `409` doublon (facture)

---

## 8. Artefacts de debug

Configuration actuelle (`playwright.config.js`):

- `screenshot: "only-on-failure"`
- `video: "retain-on-failure"`
- `trace: "retain-on-failure"`

Commandes utiles:

```bash
npx playwright test
npx playwright show-report
```

En cas d'échec:
1. Lire le message d'assertion
2. Ouvrir la capture
3. Lire la vidéo
4. Ouvrir la trace
5. Vérifier si l'écart est un bug applicatif ou un test à corriger

---

## 9. Parcours pédagogique recommandé

### Étape 1 — Bases
- Lire `docs/tests/01-introduction-tests.md`
- Lire `docs/tests/14-guide-assertions.md`

### Étape 2 — Comprendre l'app
- Lire `docs/tests/02-analyse-application.md`
- Rejouer manuellement les parcours

### Étape 3 — Écrire vos premiers tests
- S'inspirer de `tests-exemples/`
- Implémenter les exercices dans votre dossier `tests/`

### Étape 4 — Structurer la recette
- Utiliser `docs/tests/15-construction-scenario.md`
- Suivre `docs/tests/16-matrice-tests.md` (45 scénarios)

### Étape 5 — Signaler proprement les anomalies
- Utiliser `docs/tests/17-rapport-anomalie.md`

---

## Ressources du projet

| Ressource | Emplacement |
|-----------|-------------|
| Cours thématique complet | `docs/tests/` |
| Aide-mémoire Playwright | `docs/playwright-cheatsheet.md` |
| Exemples de syntaxe | `tests-exemples/` |
| Énoncés exercices | `exercices/` |

---

## Déploiement Vercel (services)

- Frontend: `/`
- Backend: `/_/backend`

Variables backend à définir dans Vercel:
`DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `JWT_EXPIRES_IN`.
