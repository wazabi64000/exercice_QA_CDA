# 07 — Tests des dépenses

Module : gestion des dépenses.  
Route : `/expenses`  
Application : https://exercice-qa-cda.vercel.app/

Rôle requis pour l'écriture : Administrateur ou Comptable.

**Note :** contrairement aux factures, la page Dépenses ne propose pas de champ de recherche ni de filtre dans l'interface actuelle. Les scénarios de recherche portent sur la consultation du tableau complet et sur les requêtes API si extension future.

---

## Interface — éléments principaux

| Élément | `data-testid` |
|---------|---------------|
| Formulaire | `expense-form` |
| Libellé | `expense-label` |
| Catégorie | `expense-category` |
| Date | `expense-date` |
| Montant | `expense-amount` |
| Bouton submit | `expense-submit` |
| Tableau | `expenses-table` |
| Ligne | `expense-row-{id}` |
| Modifier | `expense-edit-{id}` |
| Supprimer | `expense-delete-{id}` |

---

## Données seed de référence

| Libellé | Catégorie | Montant |
|---------|-----------|---------|
| Fournitures bureau | Administratif | 120,00 EUR |
| Abonnement logiciel | Informatique | 49,99 EUR |
| Déplacement client | Transport | 85,50 EUR |

---

## Scénario DEP-001 — Affichage de la liste

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le chargement des dépenses |
| **Prérequis** | Comptable connecté |

**Résultat attendu :**

- `expenses-table` visible avec au moins 3 lignes seed

**Assertions métier :**

- Colonnes Libellé, Catégorie, Date, Montant affichées

---

## Scénario DEP-002 — Création de dépense

| Élément | Détail |
|---------|--------|
| **Objectif** | Enregistrer une nouvelle dépense |
| **Prérequis** | Comptable connecté |

**Étapes :**

1. Remplir libellé, catégorie, date, montant
2. Cliquer « Ajouter »

**Résultat attendu :**

- Ligne ajoutée au tableau
- Formulaire réinitialisé
- API : 201 avec objet créé

**Assertions métier :**

- Les quatre champs saisis apparaissent dans la ligne
- Le total des dépenses sur le dashboard évolue (via API stats)

---

## Scénario DEP-003 — Modification de dépense

| Élément | Détail |
|---------|--------|
| **Objectif** | Mettre à jour une dépense existante |
| **Prérequis** | Comptable ; dépense modifiable |

**Étapes :**

1. Cliquer « Modifier »
2. Changer le libellé ou le montant
3. Valider

**Résultat attendu :**

- Valeurs mises à jour dans le tableau

**Assertions métier :**

- L'identifiant de la ligne reste le même
- Le montant modifié impacte les statistiques agrégées

---

## Scénario DEP-004 — Suppression de dépense

| Élément | Détail |
|---------|--------|
| **Objectif** | Retirer une dépense du registre |
| **Prérequis** | Dépense créée pour le test |

**Étapes :**

1. Supprimer la dépense de test
2. Confirmer le dialogue

**Résultat attendu :**

- Ligne absente après rechargement
- API : 200 `{ message: "Dépense supprimée" }`

---

## Scénario DEP-005 — Consultation sans filtre (recherche UI non disponible)

| Élément | Détail |
|---------|--------|
| **Objectif** | Documenter l'absence de recherche et valider la liste complète |
| **Prérequis** | Comptable connecté |

**Étapes :**

1. Parcourir visuellement le tableau
2. Identifier une dépense par libellé (ex. « Fournitures bureau »)

**Résultat attendu :**

- La dépense est localisable à l'œil dans la liste triée par date décroissante

**Assertions métier :**

- Pas de champ `expense-search` dans l'application actuelle
- Le testeur ne doit pas tester une recherche UI inexistante

**Si évolution future :** adapter ce scénario lorsqu'un filtre sera ajouté.

---

## Scénario DEP-006 — Validation champs obligatoires

| Élément | Détail |
|---------|--------|
| **Objectif** | Bloquer une création incomplète |
| **Prérequis** | Comptable ; formulaire vide |

**Résultat attendu :**

- Pas de nouvelle ligne
- API POST avec corps vide : 400

**Assertions métier :**

- Tous les champs sont requis métier et technique

---

## Scénario DEP-007 — Montant nul ou négatif

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le comportement sur montant atypique |
| **Prérequis** | Comptable connecté |

**Étapes :**

1. Saisir montant 0 ou valeur négative si le champ l'accepte

**Résultat attendu :**

- Comportement à observer et documenter : acceptation ou rejet
- Impact sur le total des dépenses si accepté

**Assertions métier :**

- Le testeur note si la règle métier interdit les montants négatifs (non implémenté explicitement côté backend actuellement)

**Risque :** absence de validation métier stricte sur le signe du montant.

---

## Scénario DEP-008 — Lecteur en lecture seule

| Élément | Détail |
|---------|--------|
| **Objectif** | Confirmer l'interdiction d'écriture |
| **Prérequis** | Lecteur connecté |

**Résultat attendu :**

- Tableau visible, formulaire et actions absents
- API POST : 403

---

## Scénario DEP-009 — Erreur API non affichée

| Élément | Détail |
|---------|--------|
| **Objectif** | Documenter une limite de l'interface |
| **Prérequis** | Comptable ; provoquer une erreur API (ex. session invalide) |

**Résultat attendu :**

- L'interface ne possède pas de zone d'erreur dédiée sur la page Dépenses

**Assertions métier :**

- Le testeur vérifie le comportement réel et le signale en anomalie si aucun retour utilisateur

**Risque fonctionnel :** échec silencieux côté UI.

---

## Codes API

| Situation | Code | Message |
|-----------|------|---------|
| Création OK | 201 | Objet dépense |
| Champs manquants | 400 | Champs obligatoires manquants |
| Lecteur | 403 | Modification non autorisée pour votre rôle |
| Id inconnu | 404 | Dépense introuvable |
| Suppression OK | 200 | Dépense supprimée |

---

## Raisonnement du testeur

Prioriser DEP-002 (création) comme cas nominal. Les dépenses influencent le bénéfice du dashboard : envisager une vérification croisée via GET `/dashboard/stats` après création. Ne pas confondre avec les filtres factures (module différent).
