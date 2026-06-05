# 05 — Tests de rôles

Module : droits et restrictions par rôle.  
Application : https://exercice-qa-cda.vercel.app/

Les rôles sont appliqués à deux niveaux : interface (masquage des actions) et API (codes HTTP 403).

---

## Matrice des droits

| Action | Administrateur | Comptable | Lecteur |
|--------|----------------|-----------|---------|
| Consulter dashboard | Oui | Oui | Oui |
| Consulter factures | Oui | Oui | Oui |
| Créer / modifier / supprimer facture | Oui | Oui | Non |
| Consulter dépenses | Oui | Oui | Oui |
| Créer / modifier / supprimer dépense | Oui | Oui | Non |
| Consulter rapports | Oui | Oui | Oui |
| Menu Utilisateurs | Oui | Non | Non |
| API GET /users | Oui | Non (403) | Non (403) |
| API POST /invoices | Oui | Oui | Non (403) |

---

## Rôle : Administrateur

### Droits

- Lecture sur toutes les pages
- Écriture sur factures et dépenses
- Gestion complète des utilisateurs (CRUD)
- Accès au menu et à la route `/users`

### Restrictions

- Ne peut pas supprimer son propre compte via l'API (erreur 400)
- Soumis aux mêmes validations de formulaire que les autres rôles

### Scénario ROLE-ADM-001 — Visibilité du menu Utilisateurs

| Élément | Détail |
|---------|--------|
| **Prérequis** | Administrateur connecté |
| **Étapes** | Observer la barre de navigation |
| **Résultat attendu** | `nav-users` visible |
| **Assertions métier** | L'administrateur identifie clairement la fonction de gestion des comptes |

### Scénario ROLE-ADM-002 — Création d'utilisateur

| Élément | Détail |
|---------|--------|
| **Prérequis** | Administrateur sur `/users` |
| **Étapes** | Remplir le formulaire avec un email unique et valider |
| **Résultat attendu** | Nouvelle ligne dans `users-table` |
| **Assertions métier** | L'administrateur peut provisionner un nouveau compte |

### Actions interdites (à vérifier côté API)

- Suppression de son propre compte : 400 « Impossible de supprimer votre propre compte »

**Risque recette Vercel :** le compte admin@compta.local peut être indisponible. Tester sur l'environnement cible ou en local.

---

## Rôle : Comptable

### Droits

- Lecture : dashboard, factures, dépenses, rapports
- Écriture : création, modification, suppression de factures et dépenses
- Affichage de `user-info` avec rôle Comptable

### Restrictions

- Pas d'accès au menu Utilisateurs
- Redirection si tentative d'accès à `/users`
- API `/users` retourne 403

### Scénario ROLE-CPT-001 — Absence du menu Utilisateurs

| Élément | Détail |
|---------|--------|
| **Prérequis** | Comptable connecté |
| **Résultat attendu** | `nav-users` non présent dans le DOM |
| **Assertions métier** | Le comptable ne voit pas une fonction hors de son périmètre |

### Scénario ROLE-CPT-002 — Écriture facture autorisée

| Élément | Détail |
|---------|--------|
| **Prérequis** | Comptable sur `/invoices` |
| **Étapes** | Créer une facture avec numéro unique |
| **Résultat attendu** | Facture visible dans le tableau |
| **Assertions métier** | `invoice-form` et `invoice-submit` sont présents et fonctionnels |

### Scénario ROLE-CPT-003 — Tentative d'accès utilisateurs par URL

| Élément | Détail |
|---------|--------|
| **Prérequis** | Comptable connecté |
| **Étapes** | Naviguer vers `/users` |
| **Résultat attendu** | Redirection `/dashboard` |
| **Assertions métier** | Le contrôle de rôle n'est pas contournable par l'URL |

### Actions interdites

| Action | Comportement attendu |
|--------|---------------------|
| GET /api/users | 403 Accès refusé |
| POST /api/users | 403 Accès refusé |

---

## Rôle : Lecteur

### Droits

- Lecture : dashboard, factures, dépenses, rapports
- Connexion et déconnexion
- Consultation des tableaux de données

### Restrictions

- Bandeau `read-only-banner` affiché
- Absence des formulaires `invoice-form` et `expense-form`
- Absence des boutons `invoice-edit-*`, `invoice-delete-*`, `expense-edit-*`, `expense-delete-*`
- API d'écriture retourne 403

### Scénario ROLE-LEC-001 — Bandeau lecture seule

| Élément | Détail |
|---------|--------|
| **Prérequis** | Lecteur connecté |
| **Résultat attendu** | Texte « Mode lecture seule — aucune modification autorisée. » visible |
| **Assertions métier** | L'utilisateur est informé de sa limitation |

### Scénario ROLE-LEC-002 — Consultation factures sans écriture

| Élément | Détail |
|---------|--------|
| **Prérequis** | Lecteur sur `/invoices` |
| **Résultat attendu** | `invoices-table` visible ; `invoice-form` absent |
| **Assertions métier** | Les données sont consultables sans possibilité de modification UI |

### Scénario ROLE-LEC-003 — Blocage API création facture

| Élément | Détail |
|---------|--------|
| **Prérequis** | Token JWT lecteur |
| **Étapes** | POST `/invoices` avec corps valide |
| **Résultat attendu** | 403 — « Modification non autorisée pour votre rôle » |
| **Assertions métier** | La sécurité est appliquée côté serveur, pas seulement côté interface |

### Actions interdites

| Action UI | Action API |
|-----------|------------|
| Créer facture | POST /invoices → 403 |
| Modifier facture | PUT /invoices/:id → 403 |
| Supprimer facture | DELETE /invoices/:id → 403 |
| Créer dépense | POST /expenses → 403 |
| Accès utilisateurs | GET /users → 403 |

---

## Scénario transversal ROLE-004 — Cohérence UI et API

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier que l'interface et l'API appliquent les mêmes règles |
| **Méthode** | Pour chaque rôle, comparer éléments visibles et codes HTTP sur une action interdite |

**Résultat attendu :**

- Si l'UI masque une action, l'API refuse aussi l'action directe
- Pas de situation où l'UI permet une action que l'API rejette systématiquement sans retour utilisateur (sauf dépenses sans zone d'erreur)

---

## Risques fonctionnels par rôle

| Rôle | Risque principal |
|------|------------------|
| Administrateur | Suppression accidentelle du dernier admin |
| Comptable | Confusion avec droits admin si menu mal masqué |
| Lecteur | Contournement par appel API direct |
| Tous | Token volé permet actions du rôle associé |

---

## Raisonnement du testeur

1. Choisir un compte par rôle
2. Lister ce qui doit être visible et invisible
3. Tester l'UI puis confirmer une action interdite via l'API
4. Documenter les écarts entre environnements (admin Vercel)

Voir aussi : `04-tests-navigation.md` (accès routes), `11-tests-securite.md` (contournement).
