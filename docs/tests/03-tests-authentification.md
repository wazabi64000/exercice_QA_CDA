# 03 — Tests d'authentification

Module : connexion, session, déconnexion.  
Application : https://exercice-qa-cda.vercel.app/

Ce document décrit les scénarios à concevoir. L'apprenant rédige les scripts Playwright correspondants.

---

## Scénario AUTH-001 — Connexion valide (Comptable)

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier qu'un utilisateur autorisé accède à l'application |
| **Prérequis** | Utilisateur non connecté ; compte comptable actif |

**Étapes :**

1. Ouvrir `/login`
2. Saisir `comptable@compta.local` dans le champ email
3. Saisir `comptable123` dans le champ mot de passe
4. Cliquer sur « Se connecter »

**Résultat attendu :**

- Redirection vers `/dashboard`
- Titre « Tableau de bord » affiché
- Zone `user-info` contient le rôle Comptable

**Éléments à vérifier :**

| Élément | Attendu |
|---------|---------|
| URL | Se termine par `/dashboard` |
| `login-error` | Non visible |
| `user-info` | Visible avec nom et rôle |
| `nav-dashboard` | Visible |

**Assertions métier :**

- L'utilisateur authentifié accède au tableau de bord
- L'identité affichée correspond au compte utilisé
- Aucun message d'erreur de connexion

**Sélecteurs potentiels :** `login-email`, `login-password`, `login-submit`, `page-title`, `user-info`

**Risque :** test exécuté avant la fin du chargement ; le testeur doit attendre la disparition de l'état de chargement.

---

## Scénario AUTH-002 — Connexion invalide

| Élément | Détail |
|---------|--------|
| **Objectif** | Refuser une tentative avec de mauvais identifiants |
| **Prérequis** | Utilisateur non connecté |

**Étapes :**

1. Ouvrir `/login`
2. Saisir un email valide syntaxiquement mais inconnu en base
3. Saisir un mot de passe incorrect
4. Cliquer sur « Se connecter »

**Résultat attendu :**

- L'utilisateur reste sur `/login`
- Message d'erreur affiché
- Pas d'accès au tableau de bord

**Assertions métier :**

- `login-error` est visible
- Le texte mentionne un échec d'identification (ex. « Identifiants invalides »)
- L'URL ne pointe pas vers `/dashboard`
- Le titre de connexion reste visible

**Risque :** confusion entre validation HTML5 et erreur serveur.

---

## Scénario AUTH-003 — Email vide

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le blocage de la soumission sans email |
| **Prérequis** | Page `/login` |

**Étapes :**

1. Laisser le champ email vide
2. Remplir le mot de passe
3. Tenter de soumettre le formulaire

**Résultat attendu :**

- Le navigateur bloque la soumission (attribut `required`) ou l'API retourne 400 si contournement
- Pas de redirection vers le dashboard

**Assertions métier :**

- Aucune session ouverte
- L'utilisateur reste sur la page de connexion

**Note technique :** le champ possède `type="email"` et `required`. Le testeur peut vérifier le comportement natif ou simuler un appel API sans email (voir document 09).

---

## Scénario AUTH-004 — Mot de passe vide

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le blocage de la soumission sans mot de passe |
| **Prérequis** | Page `/login` |

**Étapes :**

1. Remplir l'email
2. Laisser le mot de passe vide
3. Tenter de soumettre

**Résultat attendu :**

- Pas de connexion réussie
- Formulaire toujours affiché

**Assertions métier :**

- Identique à AUTH-003 pour la logique métier : aucune session créée

---

## Scénario AUTH-005 — Déconnexion

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier la fermeture de session côté client |
| **Prérequis** | Comptable connecté sur une page protégée |

**Étapes :**

1. Se connecter avec le compte comptable
2. Cliquer sur `logout-button`
3. Tenter d'accéder à `/dashboard`

**Résultat attendu :**

- Après déconnexion, accès à `/dashboard` impossible sans reconnexion
- Redirection vers `/login`
- Formulaire de connexion visible

**Assertions métier :**

- Le bouton de déconnexion est accessible quand connecté
- Après déconnexion, `login-title` est visible
- Navigation vers `/dashboard` redirige vers `/login`

**Risque :** l'interface ne appelle pas l'endpoint POST `/auth/logout` ; la déconnexion repose sur la suppression du token local. Le test porte sur le comportement UI, pas sur l'invalidation serveur du jeton.

---

## Scénario AUTH-006 — Session expirée

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le comportement lorsque le jeton n'est plus valide |
| **Prérequis** | Compte valide ; mécanisme de session courte ou token expiré |

**Étapes (approche API recommandée pour la préparation) :**

1. Obtenir un token via POST `/auth/login` avec l'en-tête `x-test-short-session: true` (durée 3 secondes en configuration de test)
2. Attendre l'expiration
3. Appeler GET `/auth/me` ou recharger une page protégée

**Résultat attendu :**

- API : réponse 401 avec message de session invalide
- Interface : après rechargement, redirection vers `/login` ou perte de session

**Assertions métier :**

- Un utilisateur dont la session a expiré ne peut plus accéder aux données protégées
- Le message d'erreur API est explicite

**Risque :** scénario sensible au timing ; prévoir une marge d'attente suffisante.

---

## Scénario AUTH-007 — Connexion valide (Lecteur)

| Élément | Détail |
|---------|--------|
| **Objectif** | Confirmer que le rôle Lecteur peut s'authentifier |
| **Prérequis** | Compte lecteur@compta.local actif |

**Étapes :**

1. Connexion avec lecteur@compta.local / lecteur123
2. Observer la page d'accueil

**Résultat attendu :**

- Accès au dashboard
- Bandeau `read-only-banner` visible

**Assertions métier :**

- L'authentification ne dépend pas du rôle
- Les restrictions s'appliquent après connexion, pas à la connexion elle-même

---

## Scénario AUTH-008 — Utilisateur déjà connecté accède à /login

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier la redirection automatique |
| **Prérequis** | Session active |

**Étapes :**

1. Se connecter
2. Naviguer manuellement vers `/login`

**Résultat attendu :**

- Redirection vers `/dashboard`
- Formulaire de connexion non affiché

**Assertions métier :**

- Un utilisateur connecté ne doit pas ressaisir ses identifiants

---

## Synthèse des messages attendus

| Contexte | Message ou code |
|----------|-----------------|
| Champs login absents (API) | 400 — « Email et mot de passe requis » |
| Identifiants incorrects | 401 — « Identifiants invalides » |
| Sans token sur route protégée | 401 — « Authentification requise » |
| Token expiré | 401 — « Session invalide ou expirée » |

---

## Raisonnement du testeur

Avant d'écrire le script :

1. Identifier le type de cas : nominal ou erreur
2. Définir l'état initial (connecté ou non)
3. Lister les preuves observables (URL, message, visibilité)
4. Choisir un compte adapté au scénario
5. Prévoir l'attente du chargement réseau après la soumission

Les modèles dans `tests-exemples/login.spec.js` montrent la syntaxe pour AUTH-001. Les scénarios AUTH-002 à AUTH-008 restent à implémenter par l'apprenant.
