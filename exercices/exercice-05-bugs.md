# Exercice 10 — Bugs

**Application de recette :** https://exercice-qa-cda.vercel.app/  
**Documentation :** `documentation/Guide_Rapport_Bug.md`, scénario CT-021 (BUG-PEDAGO-10)

---

# Exercice 10 — Détecter un bug volontaire

## Contexte métier

Avant une mise en production, le testeur QA doit être capable de détecter des anomalies fonctionnelles en comparant le comportement observé à la spécification métier.

## Objectif

Écrire un test qui **échoue** car il met en évidence un **bug intentionnel** présent dans l'application.

## Fonctionnalités concernées

- Page `/dashboard`
- Indicateur « Nombre de factures »

## Spécification métier (attendu)

Le tableau de bord doit afficher le **nombre réel de factures** enregistrées en base de données.

Après initialisation de la base (`npm run db:init`), **3 factures** de démonstration sont présentes.

## Résultat attendu du test

- Votre test doit vérifier que le compteur affiche **3**
- Le test **doit échouer** : l'application affiche une valeur incorrecte
- Analysez l'échec via le rapport HTML (`npm run report`)
- Consultez la capture, la vidéo et la trace générées automatiquement

## Livrable complémentaire

Rédigez un court rapport de bug (5–10 lignes) contenant :

1. Titre du bug
2. Étapes de reproduction
3. Résultat attendu vs obtenu
4. Sévérité proposée

## Indices techniques

- Connectez-vous en tant qu'administrateur ou comptable
- Ciblez l'élément `data-testid="stat-invoice-count"`
- Ne corrigez pas l'application : votre rôle est de **détecter** le défaut
