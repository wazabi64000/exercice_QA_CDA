# Exercice 5 — Dépenses

**Application de recette :** https://exercice-qa-cda.vercel.app/  
**Documentation :** `documentation/Cahier_Recette.md` §7, scénarios CT-030 à CT-032

---

# Exercice 5 — Création de dépense

## Contexte métier

Le comptable enregistre les dépenses de l'entreprise pour calculer le bénéfice réel. Chaque dépense comporte un libellé, une catégorie, une date et un montant.

## Objectif

Écrire un test de **création de dépense** en tant que comptable.

## Fonctionnalités concernées

- Page `/expenses`
- Formulaire de saisie
- Tableau des dépenses

## Résultat attendu

- La dépense créée apparaît dans le tableau
- Le libellé, la catégorie, la date et le montant correspondent aux valeurs saisies

## Indices

- Structure similaire à l'exemple `tests-exemples/facture.spec.js`
- Connectez-vous avec `comptable@compta.local` / `comptable123`
- Utilisez un libellé unique pour faciliter la vérification
