# 04 — Tests de navigation

Module : menus, accès aux pages, redirections.  
Application : https://exercice-qa-cda.vercel.app/

---

## Structure de navigation

ComptaManager utilise une barre de navigation horizontale. Il n'existe pas de sous-menus déroulants : chaque entrée mène directement à une page.

| Entrée menu | `data-testid` | Route | Rôle requis |
|-------------|---------------|-------|-------------|
| ComptaManager (titre) | `app-title` | `/dashboard` | Connecté |
| Tableau de bord | `nav-dashboard` | `/dashboard` | Connecté |
| Factures | `nav-invoices` | `/invoices` | Connecté |
| Dépenses | `nav-expenses` | `/expenses` | Connecté |
| Rapports | `nav-reports` | `/reports` | Connecté |
| Utilisateurs | `nav-users` | `/users` | Administrateur |

---

## Scénario NAV-001 — Accès au tableau de bord via le menu

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier la navigation depuis le menu principal |
| **Prérequis** | Comptable connecté sur une autre page |

**Étapes :**

1. Se connecter
2. Cliquer sur « Factures »
3. Cliquer sur « Tableau de bord »

**Résultat attendu :**

- URL `/dashboard`
- Titre de page « Tableau de bord » visible

**Assertions métier :**

- Le lien actif reflète la page courante
- Le contenu correspond à la route sélectionnée

---

## Scénario NAV-002 — Parcours complet des menus (Comptable)

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier l'accessibilité de chaque entrée autorisée |
| **Prérequis** | Comptable connecté |

**Étapes :**

1. Cliquer successivement : Factures, Dépenses, Rapports, Tableau de bord
2. Observer l'URL et le titre de chaque page

**Résultat attendu :**

| Clic | URL | Titre attendu |
|------|-----|---------------|
| Factures | `/invoices` | Factures |
| Dépenses | `/expenses` | Dépenses |
| Rapports | `/reports` | Rapports |
| Tableau de bord | `/dashboard` | Tableau de bord |

**Assertions métier :**

- Chaque page se charge sans erreur bloquante
- Le menu Utilisateurs est absent pour le Comptable

---

## Scénario NAV-003 — Accès Utilisateurs (Administrateur)

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier la navigation admin vers la gestion des comptes |
| **Prérequis** | Administrateur connecté (vérifier disponibilité sur Vercel) |

**Étapes :**

1. Vérifier la présence de `nav-users`
2. Cliquer sur Utilisateurs

**Résultat attendu :**

- URL `/users`
- Formulaire et tableau utilisateurs visibles

**Assertions métier :**

- Seul l'administrateur voit et atteint cette entrée

---

## Scénario NAV-004 — Retour via le titre de l'application

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le raccourci vers le dashboard |
| **Prérequis** | Utilisateur connecté sur `/invoices` |

**Étapes :**

1. Cliquer sur `app-title` (ComptaManager)

**Résultat attendu :**

- Redirection vers `/dashboard`

**Assertions métier :**

- Le titre agit comme ancrage de navigation principale

---

## Scénario NAV-005 — Retour arrière navigateur

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le comportement du bouton Précédent du navigateur |
| **Prérequis** | Comptable connecté |

**Étapes :**

1. Aller sur `/dashboard`
2. Naviguer vers `/invoices`
3. Utiliser le retour arrière du navigateur

**Résultat attendu :**

- Retour à `/dashboard` ou page précédente cohérente
- L'utilisateur reste connecté

**Assertions métier :**

- La session n'est pas perdue lors de la navigation historique
- Le contenu affiché correspond à l'URL

**Risque :** comportement variable selon le navigateur ; documenter le navigateur utilisé (Chromium par défaut dans Playwright).

---

## Scénario NAV-006 — Navigation protégée sans authentification

| Élément | Détail |
|---------|--------|
| **Objectif** | Bloquer l'accès direct aux routes privées |
| **Prérequis** | Aucune session ; navigateur sans token |

**Étapes :**

1. Ouvrir directement `/invoices`
2. Ouvrir directement `/expenses`
3. Ouvrir directement `/dashboard`

**Résultat attendu :**

- Redirection systématique vers `/login` pour chaque tentative

**Assertions métier :**

- Aucune donnée métier n'est affichée sans authentification
- Le formulaire de connexion est proposé

---

## Scénario NAV-007 — Page inexistante

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier la gestion des URL non définies |
| **Prérequis** | Utilisateur connecté |

**Étapes :**

1. Naviguer vers `/route-inexistante`

**Résultat attendu :**

- Redirection vers `/dashboard` (règle catch-all de l'application)

**Assertions métier :**

- L'utilisateur n'obtient pas d'écran vide ou d'erreur technique brute
- Il reste dans l'application authentifiée

---

## Scénario NAV-008 — Racine de l'application

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le comportement de `/` |
| **Prérequis** | Utilisateur connecté |

**Étapes :**

1. Ouvrir `/`

**Résultat attendu :**

- Redirection vers `/dashboard`

**Assertions métier :**

- Point d'entrée unique vers le tableau de bord pour un utilisateur authentifié

---

## Scénario NAV-009 — Accès /users sans droit (Comptable)

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le contrôle de rôle sur la navigation |
| **Prérequis** | Comptable connecté |

**Étapes :**

1. Saisir manuellement l'URL `/users`

**Résultat attendu :**

- Redirection vers `/dashboard`
- Pas d'affichage du formulaire utilisateurs

**Assertions métier :**

- La restriction de rôle s'applique même en contournant le menu

---

## Éléments à vérifier (checklist navigation)

| Point de contrôle | Méthode de vérification |
|-----------------|----------------------|
| URL correcte après clic | Assertion sur `page.url()` |
| Titre de page cohérent | `page-title` ou rôle heading |
| Menu actif | Classe CSS `active` sur le NavLink |
| Session maintenue | `user-info` toujours visible |
| Pages interdites | Redirection ou absence de contenu sensible |

---

## Risques fonctionnels

| Risque | Scénario associé |
|--------|------------------|
| Menu visible mais page inaccessible | NAV-002, NAV-003 |
| Contournement URL | NAV-006, NAV-009 |
| Perte de session à la navigation | NAV-005 |
| Route orpheline | NAV-007 |

---

## Raisonnement du testeur

La navigation valide que l'architecture de routes et les gardes d'authentification fonctionnent ensemble. Un test de navigation réussi ne garantit pas que les données affichées sont correctes : compléter avec les tests métier des documents 06 et 07.
