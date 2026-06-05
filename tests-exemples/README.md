# Tests-exemples Playwright

Ce dossier contient **3 modèles professionnels** à étudier.

## Important

- Ces fichiers sont des **exemples pédagogiques**, pas la suite complète de tests.
- **Ne les exécutez pas pour valider l'application** : servez-vous-en pour comprendre les bonnes pratiques.
- **Écrivez vos propres scénarios** dans un dossier `tests/` (à créer par vos soins).

## Fichiers

| Fichier | Concepts illustrés |
|---------|-------------------|
| `login.spec.js` | `test()`, `expect()`, `goto()`, `getByRole()`, `getByLabel()` |
| `dashboard.spec.js` | Navigation, contenu, `toBeVisible()` |
| `facture.spec.js` | Formulaire, `fill()`, `click()`, `selectOption()`, validation |

## Exécuter un exemple (formateur)

```bash
npx playwright test tests-exemples/login.spec.js
npx playwright test tests-exemples/dashboard.spec.js
npx playwright test tests-exemples/facture.spec.js
```

## Bonnes pratiques montrées

1. Préférer `getByRole` et `getByLabel` aux sélecteurs CSS fragiles
2. Une assertion claire par comportement attendu
3. Données de test uniques (`Date.now()` pour éviter les doublons)
4. `test.describe` pour regrouper les scénarios d'une même fonctionnalité

## Aller plus loin

Consultez `docs/playwright-cheatsheet.md` et les énoncés dans `exercices/`.
