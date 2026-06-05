# 08 — Tests utilisateurs

Module : gestion des comptes.  
Route : `/users`  
Application : https://exercice-qa-cda.vercel.app/

Accès réservé au rôle **Administrateur** (interface et API).

---

## Interface — éléments principaux

| Élément | `data-testid` |
|---------|---------------|
| Formulaire | `user-form` |
| Email | `user-email` |
| Mot de passe | `user-password` |
| Nom complet | `user-fullname` |
| Rôle | `user-role` |
| Bouton submit | `user-submit` |
| Tableau | `users-table` |
| Ligne | `user-row-{id}` |
| Modifier | `user-edit-{id}` |
| Supprimer | `user-delete-{id}` |

Rôles assignables : Administrateur, Comptable, Lecteur.

---

## Prérequis environnement

Vérifier que le compte administrateur peut se connecter sur l'environnement testé. Sur Vercel, `admin@compta.local` peut retourner 401. En cas d'indisponibilité, exécuter ces scénarios en local (`npm run dev`).

---

## Scénario USR-001 — Accès à la page Utilisateurs

| Élément | Détail |
|---------|--------|
| **Objectif** | Confirmer l'accès admin |
| **Prérequis** | Administrateur connecté |

**Résultat attendu :**

- URL `/users`
- `users-table` et `user-form` visibles

**Assertions métier :**

- Seul l'administrateur atteint cette page via le menu

---

## Scénario USR-002 — Liste des utilisateurs

| Élément | Détail |
|---------|--------|
| **Objectif** | Afficher les comptes existants |
| **Prérequis** | Administrateur sur `/users` |

**Résultat attendu :**

- Au moins les comptes démo listés (emails comptable, lecteur, admin si présent)
- Colonnes : Email, Nom, Rôle, Actions

**Assertions métier :**

- Chaque ligne correspond à un compte actif en base

---

## Scénario USR-003 — Création d'utilisateur

| Élément | Détail |
|---------|--------|
| **Objectif** | Ajouter un compte avec rôle Comptable |
| **Prérequis** | Email unique non utilisé |

**Étapes :**

1. Remplir email, mot de passe, nom complet, rôle
2. Valider

**Résultat attendu :**

- Nouvelle ligne dans le tableau
- API : 201

**Assertions métier :**

- Le nouvel utilisateur peut se connecter avec les identifiants créés (test manuel ou scénario séparé)

**Données :** email unique du type `testeur+{timestamp}@example.local`

---

## Scénario USR-004 — Modification d'utilisateur

| Élément | Détail |
|---------|--------|
| **Objectif** | Changer le nom ou le rôle |
| **Prérequis** | Utilisateur de test existant |

**Étapes :**

1. Modifier un compte de test
2. Changer le nom complet
3. Valider

**Résultat attendu :**

- Valeur mise à jour dans le tableau
- Mot de passe optionnel en modification (champ peut rester vide)

**Assertions métier :**

- L'identifiant email reste cohérent si non modifié

---

## Scénario USR-005 — Suppression d'utilisateur

| Élément | Détail |
|---------|--------|
| **Objectif** | Retirer un compte de test |
| **Prérequis** | Utilisateur créé pour le test (pas l'admin connecté) |

**Résultat attendu :**

- Ligne supprimée
- API : 200 « Utilisateur supprimé »

---

## Scénario USR-006 — Gestion des rôles à la création

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier l'assignation de chaque rôle |
| **Prérequis** | Administrateur connecté |

**Étapes :**

1. Créer un utilisateur avec rôle Lecteur
2. Se connecter avec ce compte (session séparée ou déconnexion)

**Résultat attendu :**

- Le bandeau lecture seule s'affiche
- Pas d'accès écriture factures

**Assertions métier :**

- Le rôle sélectionné dans le formulaire détermine les droits effectifs

---

## Cas limites

### USR-LIM-001 — Suppression de son propre compte

| Élément | Détail |
|---------|--------|
| **Objectif** | Empêcher l'auto-suppression |
| **Prérequis** | Administrateur connecté |

**Étapes :** tenter de supprimer la ligne correspondant à l'admin connecté

**Résultat attendu :**

- API : 400 « Impossible de supprimer votre propre compte »

**Assertions métier :**

- L'administrateur ne peut pas se retirer lui-même par erreur

---

### USR-LIM-002 — Champs obligatoires à la création

| Élément | Détail |
|---------|--------|
| **Résultat attendu** | API 400 si email, password, full_name ou role manquant |

---

### USR-LIM-003 — Rôle invalide

| Élément | Détail |
|---------|--------|
| **Étapes** | POST API avec role « SuperAdmin » inexistant |
| **Résultat attendu** | API 400 « Rôle invalide » |

---

### USR-LIM-004 — Accès Comptable

| Élément | Détail |
|---------|--------|
| **Étapes** | GET /api/users avec token comptable |
| **Résultat attendu** | 403 « Accès refusé » |

---

### USR-LIM-005 — Email en doublon

| Élément | Détail |
|---------|--------|
| **Étapes** | Créer un utilisateur avec email déjà existant |
| **Résultat attendu** | Erreur serveur (contrainte base) — comportement à observer et documenter |

**Risque :** message d'erreur potentiellement peu explicite côté UI.

---

## Erreurs API

| Code | Message | Contexte |
|------|---------|----------|
| 201 | Objet utilisateur | Création OK |
| 400 | Champs obligatoires manquants | Formulaire incomplet |
| 400 | Rôle invalide | Rôle hors liste |
| 400 | Impossible de supprimer votre propre compte | Auto-suppression |
| 403 | Accès refusé | Non administrateur |
| 404 | Utilisateur introuvable | Id inexistant |

---

## Risques fonctionnels

| Risque | Impact |
|--------|--------|
| Suppression du dernier admin | Application non administrable |
| Mot de passe faible accepté | Sécurité compromise |
| Rôle mal assigné | Accès inapproprié |
| Pas de retour UI sur erreur | Opération échouée sans feedback |

---

## Raisonnement du testeur

Les tests utilisateurs manipulent des données sensibles. Créer des comptes dédiés aux tests et les supprimer en fin de scénario si possible. Ne pas supprimer les comptes démo partagés. Coupler tests UI et API pour les cas limites (USR-LIM-001, USR-LIM-004).
