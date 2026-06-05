# 09 — Tests API

Référence des endpoints ComptaManager pour préparer des tests HTTP (curl, Postman, Playwright `request`).

**Base URL recette :** `https://exercice-qa-cda.vercel.app/_/backend/api`  
**Base URL locale :** `http://localhost:3001/api`

Authentification : `Authorization: Bearer <token>` sauf indication contraire.

Ce document ne contient pas de scripts Playwright complets.

---

## Codes HTTP utilisés

| Code | Usage dans ComptaManager |
|------|--------------------------|
| 200 | Lecture, mise à jour, suppression avec corps |
| 201 | Création réussie |
| 400 | Données invalides ou règle métier (auto-suppression admin) |
| 401 | Absence ou invalidité du token |
| 403 | Rôle insuffisant |
| 404 | Ressource introuvable |
| 409 | Numéro de facture en doublon |
| 500 | Erreur serveur non gérée |

---

## GET /health

| Élément | Détail |
|---------|--------|
| **Description** | Vérifier que l'API est en ligne |
| **Rôle** | Aucun |
| **Paramètres** | Aucun |
| **Corps requête** | Aucun |
| **Réponse 200** | `{ "status": "ok", "app": "ComptaManager" }` |
| **Erreurs** | 500 si serveur ou base indisponible |

**Test recette validé :** retour 200.

---

## POST /auth/login

| Élément | Détail |
|---------|--------|
| **Description** | Authentifier un utilisateur et obtenir un JWT |
| **Rôle** | Public |
| **Corps** | `{ "email": string, "password": string }` |
| **En-tête optionnel** | `x-test-short-session: true` — expire en 3 s |

| Réponse | Code | Corps |
|---------|------|-------|
| Succès | 200 | `{ token, user: { id, email, fullName, role } }` |
| Champs absents | 400 | `{ "error": "Email et mot de passe requis" }` |
| Échec auth | 401 | `{ "error": "Identifiants invalides" }` |

---

## GET /auth/me

| Élément | Détail |
|---------|--------|
| **Description** | Retourner l'utilisateur courant |
| **Rôle** | Tout utilisateur authentifié |
| **Réponse 200** | `{ id, email, fullName, role }` |
| **401** | Token absent, expiré, ou utilisateur supprimé |

Messages 401 possibles : « Authentification requise », « Session invalide ou expirée », « Utilisateur introuvable ».

---

## POST /auth/logout

| Élément | Détail |
|---------|--------|
| **Description** | Confirmer la déconnexion côté API |
| **Rôle** | Authentifié |
| **Réponse 200** | `{ "message": "Déconnexion réussie" }` |

L'interface web n'appelle pas systématiquement cet endpoint.

---

## GET /dashboard/stats

| Élément | Détail |
|---------|--------|
| **Description** | Indicateurs agrégés |
| **Rôle** | Tout authentifié |
| **Réponse 200** | `{ invoice_count, total_invoiced, total_expenses, profit }` |

Valeurs seed : `invoice_count: 3`, `total_invoiced: 4600.5`, `total_expenses: 255.49`, `profit: 4345.01`.

---

## GET /dashboard/reports

| Élément | Détail |
|---------|--------|
| **Description** | Agrégats pour la page Rapports |
| **Rôle** | Tout authentifié |
| **Réponse 200** | `{ invoices: [...], expenses: [...] }` |

Chaque entrée contient des totaux par statut (factures) ou catégorie (dépenses).

---

## GET /invoices

| Élément | Détail |
|---------|--------|
| **Description** | Liste des factures |
| **Rôle** | Tout authentifié (lecture) |
| **Query** | `search`, `status` |
| **Réponse 200** | Tableau d'objets facture |

---

## GET /invoices/:id

| Élément | Détail |
|---------|--------|
| **Réponse 200** | Objet facture |
| **404** | `{ "error": "Facture introuvable" }` |

---

## POST /invoices

| Élément | Détail |
|---------|--------|
| **Description** | Créer une facture |
| **Rôle écriture** | Administrateur, Comptable |
| **Corps** | `{ invoice_number, client_name, invoice_date, amount, status? }` |

| Code | Erreur |
|------|--------|
| 201 | Créé |
| 400 | Champs obligatoires manquants |
| 403 | Lecteur |
| 409 | Numéro déjà existant |

---

## PUT /invoices/:id — DELETE /invoices/:id

Mêmes règles d'autorisation que POST. DELETE retourne `{ "message": "Facture supprimée" }` ou 404.

---

## GET /expenses

| Élément | Détail |
|---------|--------|
| **Description** | Liste des dépenses triées par date |
| **Rôle** | Tout authentifié |
| **Réponse 200** | Tableau |

---

## POST /expenses

| Élément | Détail |
|---------|--------|
| **Corps** | `{ label, category, expense_date, amount }` |
| **201** | Objet créé |
| **400** | Champs manquants |
| **403** | Lecteur |

---

## PUT /expenses/:id — DELETE /expenses/:id

403 lecteur, 404 introuvable, 200 succès.

---

## GET /users

| Élément | Détail |
|---------|--------|
| **Description** | Liste des utilisateurs |
| **Rôle** | Administrateur uniquement |
| **403** | Autres rôles — « Accès refusé » |

---

## POST /users

| Élément | Détail |
|---------|--------|
| **Corps** | `{ email, password, full_name, role }` |
| **201** | Utilisateur créé |
| **400** | Champs manquants ou rôle invalide |
| **403** | Non admin |

---

## PUT /users/:id — DELETE /users/:id

DELETE avec garde auto-suppression : 400 « Impossible de supprimer votre propre compte ».

---

## Stratégie de test API pour débutants

| Étape | Action |
|-------|--------|
| 1 | GET /health sans auth |
| 2 | POST /auth/login comptable |
| 3 | Stocker le token |
| 4 | GET /dashboard/stats avec Bearer |
| 5 | POST /invoices vide → attendre 400 |
| 6 | Login lecteur → POST /invoices valide → attendre 403 |
| 7 | GET /users en lecteur → attendre 403 |

Playwright permet d'exécuter ces étapes via le contexte `request` — l'apprenant construit le script à partir de cette liste.

---

## Risques

| Risque | Détection |
|--------|-----------|
| Mauvais préfixe URL sur Vercel | 404 HTML au lieu de JSON |
| Token non transmis | 401 systématique |
| Confusion 401 / 403 | Analyser le corps JSON |
| Données partagées entre tests | Utiliser des identifiants uniques |
