# Base de données ComptaManager

## Tables

- `roles` — Administrateur, Comptable, Lecteur
- `users` — comptes utilisateurs
- `invoices` — factures
- `expenses` — dépenses

## Initialisation

```bash
npm run db:up    # depuis la racine : démarre MySQL (Docker)
npm run db:migrate  # crée le schéma et les données de démo (script local)
```

Le script de migration est exécuté via `npm run db:migrate` (non versionné).

## Comptes de démo

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Administrateur | admin@compta.local | admin123 |
| Comptable | comptable@compta.local | comptable123 |
| Lecteur | lecteur@compta.local | lecteur123 |
