# Documentation pédagogique des tests — ComptaManager

Parcours progressif pour apprenants débutants en Playwright.  
**Application :** https://exercice-qa-cda.vercel.app/

Aucun script Playwright complet n'est fourni dans ce dossier. Chaque document prépare le travail du testeur.

---

## Parcours recommandé

| Ordre | Fichier | Thème |
|-------|---------|-------|
| 1 | 01-introduction-tests.md | Concepts généraux |
| 2 | 02-analyse-application.md | ComptaManager |
| 3 | 03-tests-authentification.md | Connexion, session |
| 4 | 04-tests-navigation.md | Menus, redirections |
| 5 | 05-tests-roles.md | Droits par rôle |
| 6 | 06-tests-factures.md | Module factures |
| 7 | 07-tests-depenses.md | Module dépenses |
| 8 | 08-tests-utilisateurs.md | Gestion comptes |
| 9 | 09-tests-api.md | Endpoints REST |
| 10 | 10-tests-validation.md | Saisie et rejets |
| 11 | 11-tests-securite.md | Accès et sessions |
| 12 | 12-tests-responsive.md | Viewports |
| 13 | 13-tests-accessibilite.md | Labels, clavier |
| 14 | 14-guide-assertions.md | Vérifications |
| 15 | 15-construction-scenario.md | Méthodologie |
| 16 | 16-matrice-tests.md | 45 scénarios |
| 17 | 17-rapport-anomalie.md | Signaler un défaut |

---

## Ressources complémentaires

| Ressource | Emplacement |
|-----------|-------------|
| Modèles de syntaxe Playwright | `tests-exemples/` |
| Énoncés sans solution | `exercices/` |
| Configuration Playwright | `playwright.config.js` |
| Aide-mémoire (local) | `docs/playwright-cheatsheet.md` |

---

## Exécution contre la recette Vercel

```bash
BASE_URL=https://exercice-qa-cda.vercel.app npx playwright test tests/votre-fichier.spec.js
```

Les scripts de l'apprenant sont à créer dans un dossier `tests/` à la racine du projet.

---

## Comptes de test

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Comptable | comptable@compta.local | comptable123 |
| Lecteur | lecteur@compta.local | lecteur123 |
| Administrateur | admin@compta.local | Admin123.? |

Vérifier la disponibilité du compte administrateur sur l'environnement cible.
