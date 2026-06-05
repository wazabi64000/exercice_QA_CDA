# ComptaManager — Projet pédagogique QA Playwright

Application de gestion comptable + matériel de formation pour apprenants CDA.

## Structure du projet

```
project/
├── backend/           API Express + MySQL
├── frontend/          Application React ComptaManager
├── database/          Schéma SQL et script d'initialisation
├── docs/              Documentation Playwright (cheatsheet)
├── tests-exemples/    3 modèles de tests (à étudier, pas à copier)
├── exercices/         Énoncés sans code (10 exercices)
└── README.md
```

## Démarrage

```bash
cp .env.example .env
npm run install:all
npm run db:up
npm run db:migrate
npx playwright install chromium
npm run dev
```

- Frontend : http://localhost:5180
- API : http://localhost:3001/api/health

## Comptes de démo

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Administrateur | admin@compta.local | admin123 |
| Comptable | comptable@compta.local | comptable123 |
| Lecteur | lecteur@compta.local | lecteur123 |

## Tests-exemples (modèles)

Ce projet **ne contient pas** la suite complète de tests. Seuls 3 exemples professionnels sont fournis :

| Fichier | Concepts |
|---------|----------|
| `tests-exemples/login.spec.js` | `test()`, `expect()`, `goto()`, `getByRole()`, `getByLabel()` |
| `tests-exemples/dashboard.spec.js` | Navigation, visibilité |
| `tests-exemples/facture.spec.js` | Formulaire, validation |

```bash
npx playwright test tests-exemples/login.spec.js
npm run report
```

Les apprenants doivent **s'inspirer** de ces modèles et **écrire leurs propres tests** dans un dossier `tests/` qu'ils créent eux-mêmes.

## Exercices

| Fichier | Exercices |
|---------|-----------|
| `exercices/exercice-01-connexion.md` | 1 — Connexion invalide, 2 — Déconnexion |
| `exercices/exercice-02-factures.md` | 3 — Création, 4 — Suppression, 8 — Recherche, 9 — Filtrage |
| `exercices/exercice-03-depenses.md` | 5 — Création dépense |
| `exercices/exercice-04-roles.md` | 6 — Rôles, 7 — Lecteur lecture seule |
| `exercices/exercice-05-bugs.md` | 10 — Détecter un bug volontaire |

Aucun code Playwright n'est fourni pour les exercices.

## Documentation

L'aide-mémoire Playwright (`docs/`) est fourni **localement** et n'est pas versionné.

## Preuves automatiques (échecs uniquement)

Configuré dans `playwright.config.js` :

- `screenshot: "only-on-failure"`
- `video: "retain-on-failure"`
- `trace: "retain-on-failure"`

## Déploiement Vercel (Services)

Le projet utilise **Vercel Services** via `vercel.json` à la racine :

- **Frontend** (Vite) : `/`
- **Backend** (Express) : `/_/backend` → API accessible sur `/_/backend/api/...`

Dans le dashboard Vercel, réglez le **Framework Preset** sur **Services**, puis ajoutez les variables d'environnement du backend :

| Variable | Exemple |
|----------|---------|
| `DB_HOST` | hôte MySQL (ex. AlwaysData) |
| `DB_PORT` | `3306` |
| `DB_USER` | utilisateur MySQL |
| `DB_PASSWORD` | mot de passe |
| `DB_NAME` | nom de la base |
| `JWT_SECRET` | secret JWT |
| `JWT_EXPIRES_IN` | `8h` |

Vérifiez l'API : `https://votre-app.vercel.app/_/backend/api/health`

## Objectif pédagogique

À la fin de la formation, l'apprenant sait :

- comprendre une application existante
- s'inspirer de modèles de tests professionnels
- écrire ses propres scénarios Playwright
- utiliser les bons sélecteurs et assertions
- analyser rapports, vidéos, captures et traces
- rédiger un rapport de bug
