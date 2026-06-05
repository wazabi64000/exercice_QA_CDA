# Exercices 3, 4, 8 et 9 — Factures

**Application de recette :** https://exercice-qa-cda.vercel.app/  
**Documentation :** `documentation/Cahier_Recette.md` §6, scénarios CT-022 à CT-029

---

# Exercice 3 — Création de facture

## Contexte métier

Le comptable enregistre les factures clients pour suivre le chiffre d'affaires. Chaque facture possède un numéro unique, un client, une date, un montant et un statut.

## Objectif

Écrire un test de **création de facture** en tant que comptable.

## Fonctionnalités concernées

- Page `/invoices`
- Formulaire de création
- Tableau listant les factures

## Résultat attendu

- La facture créée apparaît dans le tableau
- Tous les champs saisis sont correctement affichés
- Le numéro de facture est unique (pensez à générer une valeur dynamique)

---

# Exercice 4 — Suppression de facture

## Contexte métier

Une facture créée par erreur doit pouvoir être supprimée par un utilisateur autorisé.

## Objectif

Écrire un test qui **crée puis supprime** une facture.

## Fonctionnalités concernées

- Création de facture
- Bouton « Supprimer » sur une ligne du tableau

## Résultat attendu

- Après suppression, la facture n'apparaît plus dans le tableau
- Aucun message d'erreur bloquant n'est affiché

---

# Exercice 8 — Recherche de facture

## Contexte métier

Le comptable doit retrouver rapidement une facture par numéro ou par nom de client.

## Objectif

Écrire un test de **recherche** sur la page Factures.

## Fonctionnalités concernées

- Champ de recherche
- Filtrage dynamique du tableau

## Résultat attendu

- En recherchant « Beta », seule la facture du Client Beta est visible
- Les autres factures de démo ne sont plus affichées

## Données de référence

Les données initiales contiennent notamment `FAC-2026-002` pour le Client Beta.

---

# Exercice 9 — Filtrage par statut

## Contexte métier

Le suivi des encaissements nécessite de filtrer les factures par statut : Brouillon, Payée, En attente.

## Objectif

Écrire un test de **filtrage par statut**.

## Fonctionnalités concernées

- Liste déroulante de filtre par statut
- Tableau des factures

## Résultat attendu

- En filtrant sur « Payée », seules les factures payées sont affichées
- Les factures « En attente » ou « Brouillon » sont masquées
