# 11 — Tests de sécurité

Module : contrôles d'accès et intégrité des sessions.  
Application : https://exercice-qa-cda.vercel.app/

Ce document couvre les vérifications fonctionnelles de sécurité adaptées à un niveau débutant. Il ne remplace pas un audit de sécurité professionnel.

---

## Accès sans authentification

### Scénario SEC-001 — Routes UI protégées

| Élément | Détail |
|---------|--------|
| **Objectif** | Aucune page métier accessible sans login |
| **Prérequis** | Navigateur sans token |

**URLs à tester :**

| URL | Résultat attendu |
|-----|------------------|
| /dashboard | Redirection /login |
| /invoices | Redirection /login |
| /expenses | Redirection /login |
| /reports | Redirection /login |
| /users | Redirection /login |

**Assertions métier :**

- Aucun tableau de données n'est visible avant authentification

---

### Scénario SEC-002 — Endpoints API protégés

| Élément | Détail |
|---------|--------|
| **Objectif** | Refus systématique sans Bearer token |

**Requêtes sans en-tête Authorization :**

| Endpoint | Code attendu |
|----------|--------------|
| GET /auth/me | 401 |
| GET /invoices | 401 |
| GET /dashboard/stats | 401 |
| POST /invoices | 401 |

Message attendu : « Authentification requise ».

---

## Accès interdit (rôle insuffisant)

### Scénario SEC-003 — Lecteur et écriture

| Action | Code attendu |
|--------|--------------|
| POST /invoices | 403 |
| PUT /invoices/1 | 403 |
| DELETE /invoices/1 | 403 |
| POST /expenses | 403 |

Message : « Modification non autorisée pour votre rôle ».

---

### Scénario SEC-004 — Comptable et gestion utilisateurs

| Action | Code attendu |
|--------|--------------|
| GET /users | 403 |
| POST /users | 403 |

Message : « Accès refusé ».

---

### Scénario SEC-005 — Interface cohérente

| Rôle | Vérification UI |
|------|-----------------|
| Lecteur | Pas de formulaires d'écriture |
| Comptable | Pas de menu Utilisateurs |
| Comptable | Redirection si /users |

---

## Manipulation d'URL

### Scénario SEC-006 — Contournement menu par URL directe

| Élément | Détail |
|---------|--------|
| **Objectif** | Les gardes de route bloquent l'accès non autorisé |
| **Méthode** | Saisir `/users` en tant que Comptable |

**Attendu :** redirection `/dashboard`, pas de fuite de données utilisateurs.

---

### Scénario SEC-007 — Identifiant de ressource arbitraire

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier le comportement sur id inexistant |
| **Méthode** | GET /invoices/99999 avec token valide |

**Attendu :** 404, pas de données d'une autre ressource.

---

## Rôle insuffisant — matrice

| Ressource | Lecteur | Comptable | Admin |
|-----------|---------|-----------|-------|
| Lire factures | Oui | Oui | Oui |
| Écrire factures | Non | Oui | Oui |
| Lire users API | Non | Non | Oui |
| Écrire users | Non | Non | Oui |

---

## Session expirée

### Scénario SEC-008 — Token expiré

| Élément | Détail |
|---------|--------|
| **Prérequis** | Token obtenu avec `x-test-short-session: true` |
| **Étapes** | Attendre expiration ; appeler GET /auth/me |
| **Attendu** | 401 « Session invalide ou expirée » |

---

### Scénario SEC-009 — Token falsifié

| Élément | Détail |
|---------|--------|
| **Étapes** | Envoyer `Authorization: Bearer token_invalide` |
| **Attendu** | 401 |

---

### Scénario SEC-010 — Déconnexion et réutilisation

| Élément | Détail |
|---------|--------|
| **Étapes** | Copier le token avant déconnexion UI ; déconnecter ; réutiliser le token en API |
| **Attendu** | Le token JWT reste techniquement valide jusqu'à expiration (déconnexion UI ne révoque pas côté serveur) |

**Risque documenté :** la déconnexion est locale ; un token volé reste utilisable. À mentionner dans un rapport d'anomalie si le besoin métier exige une révocation serveur.

---

## Stockage du token

Le frontend stocke le JWT dans `localStorage` sous la clé `compta_token`.

**Point de vigilance pour le testeur :**

- Toute personne avec accès au poste peut lire le token via les outils développeur
- Hors scope des tests automatisés débutants mais à connaître

---

## Synthèse des risques

| ID | Risque | Criticité |
|----|--------|-----------|
| SEC-001 | Données exposées sans login | Bloquant |
| SEC-003 | Écriture par lecteur via API | Bloquant |
| SEC-004 | Élévation vers gestion users | Bloquant |
| SEC-006 | Contournement URL | Majeur |
| SEC-010 | Token réutilisable après logout UI | Mineur (documenté) |

---

## Raisonnement du testeur

Les tests de sécurité fonctionnelle complètent les tests métier :

1. Tester d'abord sans token (401)
2. Tester avec le mauvais rôle (403)
3. Tester le contournement URL
4. Ne pas confondre 401 et 403 dans les assertions API

Coupler avec `05-tests-roles.md` et `09-tests-api.md`.
