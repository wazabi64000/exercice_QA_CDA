# 06 — Tests des factures

Module : gestion des factures clients.  
Route : `/invoices`  
Application : https://exercice-qa-cda.vercel.app/

Rôle requis pour l'écriture : Administrateur ou Comptable.

---

## Interface — éléments principaux

| Élément | `data-testid` |
|---------|---------------|
| Recherche | `invoice-search` |
| Filtre statut | `invoice-status-filter` |
| Formulaire | `invoice-form` |
| Numéro | `invoice-number` |
| Client | `invoice-client` |
| Date | `invoice-date` |
| Montant | `invoice-amount` |
| Statut | `invoice-status` |
| Bouton submit | `invoice-submit` |
| Tableau | `invoices-table` |
| Ligne | `invoice-row-{id}` |
| Modifier | `invoice-edit-{id}` |
| Supprimer | `invoice-delete-{id}` |

Statuts possibles : Brouillon, Payée, En attente.

---

## Scénario FAC-001 — Affichage de la liste initiale

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le chargement des factures seed |
| **Prérequis** | Comptable connecté |

**Étapes :** accéder à `/invoices`

**Résultat attendu :**

- Tableau visible avec au moins 3 lignes
- Présence des numéros FAC-2026-001, FAC-2026-002, FAC-2026-003

**Assertions métier :**

- Les données de référence sont accessibles
- Colonnes Numéro, Client, Date, Montant, Statut présentes

---

## Scénario FAC-002 — Création de facture

| Élément | Détail |
|---------|--------|
| **Objectif** | Enregistrer une nouvelle facture |
| **Prérequis** | Comptable connecté ; numéro unique |

**Étapes :**

1. Remplir tous les champs obligatoires
2. Cliquer sur « Ajouter »

**Résultat attendu :**

- Nouvelle ligne dans le tableau
- Formulaire réinitialisé
- Valeurs saisies retrouvées dans la ligne

**Assertions métier :**

- La facture est persistée (visible après rechargement de page)
- Le statut par défaut est Brouillon si non modifié

**Risque :** réutiliser un numéro existant provoque l'échec FAC-006.

**Données de test :** utiliser un numéro unique (horodatage) pour éviter les conflits entre exécutions.

---

## Scénario FAC-003 — Modification de facture

| Élément | Détail |
|---------|--------|
| **Objectif** | Mettre à jour une facture existante |
| **Prérequis** | Comptable connecté ; facture modifiable |

**Étapes :**

1. Cliquer sur « Modifier » d'une ligne
2. Changer le nom du client
3. Valider avec « OK »

**Résultat attendu :**

- Client mis à jour dans le tableau
- Mode édition terminé

**Assertions métier :**

- Les autres champs restent cohérents
- Le bouton submit affiche « OK » en mode édition

---

## Scénario FAC-004 — Suppression de facture

| Élément | Détail |
|---------|--------|
| **Objectif** | Supprimer une facture |
| **Prérequis** | Comptable connecté ; facture créée pour le test |

**Étapes :**

1. Créer une facture dédiée au test
2. Cliquer « Supprimer »
3. Confirmer la boîte de dialogue navigateur

**Résultat attendu :**

- La ligne disparaît du tableau

**Assertions métier :**

- La facture n'est plus listée après rechargement

**Risque :** gérer le dialogue `confirm` dans Playwright (handler à configurer par l'apprenant).

---

## Scénario FAC-005 — Recherche par client

| Élément | Détail |
|---------|--------|
| **Objectif** | Filtrer par texte dans numéro ou client |
| **Prérequis** | Comptable sur `/invoices` ; données seed |

**Étapes :**

1. Saisir « Beta » dans `invoice-search`

**Résultat attendu :**

- Une seule ligne visible : FAC-2026-002 / Client Beta

**Assertions métier :**

- Les autres factures sont masquées
- La recherche est insensible à la casse selon comportement SQL LIKE

---

## Scénario FAC-006 — Filtrage par statut Payée

| Élément | Détail |
|---------|--------|
| **Objectif** | Afficher uniquement les factures payées |
| **Prérequis** | Données seed |

**Étapes :**

1. Sélectionner « Payée » dans `invoice-status-filter`

**Résultat attendu :**

- Une ligne : FAC-2026-001

**Assertions métier :**

- Aucune facture En attente ou Brouillon visible

---

## Scénario FAC-007 — Validation champs obligatoires

| Élément | Détail |
|---------|--------|
| **Objectif** | Empêcher la création incomplète |
| **Prérequis** | Comptable ; formulaire vide |

**Étapes :**

1. Tenter de soumettre sans remplir les champs

**Résultat attendu :**

- Validation HTML5 bloque la soumission ou API retourne 400

**Assertions métier :**

- Aucune nouvelle ligne ajoutée

---

## Scénario FAC-008 — Doublon de numéro

| Élément | Détail |
|---------|--------|
| **Objectif** | Refuser un numéro déjà utilisé |
| **Prérequis** | Comptable connecté |

**Étapes :**

1. Créer une facture avec le numéro FAC-2026-001

**Résultat attendu :**

- Message d'erreur affiché (alert danger, sans `data-testid`)
- API : 409 « Numéro de facture déjà existant »
- Pas de doublon dans le tableau

**Assertions métier :**

- L'unicité du numéro est garantie

---

## Scénario FAC-009 — Lecteur en lecture seule

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier l'absence d'écriture pour le Lecteur |
| **Prérequis** | Lecteur connecté |

**Résultat attendu :**

- `invoices-table` visible
- `invoice-form` absent
- Boutons modifier et supprimer absents

**Assertions métier :**

- Consultation possible, modification impossible via l'UI

---

## Scénario FAC-010 — Combinaison recherche et filtre

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le comportement avec critères cumulés |
| **Prérequis** | Comptable connecté |

**Étapes :**

1. Rechercher « Client »
2. Filtrer sur « Brouillon »

**Résultat attendu :**

- Seules les factures correspondant aux deux critères sont affichées

**Assertions métier :**

- Les filtres se cumulent (intersection)

---

## Erreurs et codes API associés

| Situation | Code HTTP | Message |
|-----------|-----------|---------|
| Champs manquants | 400 | Champs obligatoires manquants |
| Lecteur écrit | 403 | Modification non autorisée pour votre rôle |
| Numéro doublon | 409 | Numéro de facture déjà existant |
| Id inconnu | 404 | Facture introuvable |

---

## Risques fonctionnels

| Risque | Impact |
|--------|--------|
| Doublon accepté | Incohérence comptable |
| Suppression sans confirmation | Perte de données |
| Filtre incorrect | Mauvaise analyse client |
| Message d'erreur non visible | Utilisateur bloqué sans explication |

---

## Raisonnement du testeur

Les tests factures combinent saisie de formulaire, état du tableau et filtres. Préparer des données uniques par exécution. Valider les cas nominal (FAC-002) avant les cas d'erreur (FAC-008). Compléter les tests UI par des vérifications API documentées dans `09-tests-api.md`.
