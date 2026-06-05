# Exercices 1 et 2 — Connexion

**Application de recette :** https://exercice-qa-cda.vercel.app/  
**Documentation :** `documentation/Cahier_Recette.md`, `documentation/Matrice_Tests.md` (CT-001 à CT-005)

---

# Exercice 1 — Connexion invalide

## Contexte métier

ComptaManager est une application interne. Seuls les utilisateurs autorisés peuvent accéder aux données comptables. Une tentative de connexion avec de mauvais identifiants doit être refusée sans révéler d'information sensible.

## Objectif

Écrire un test Playwright qui vérifie le **refus d'une connexion invalide**.

## Fonctionnalités concernées

- Page `/login`
- Formulaire email / mot de passe
- Message d'erreur affiché à l'utilisateur

## Résultat attendu

- L'utilisateur reste sur la page de connexion
- Un message d'erreur visible indique que les identifiants sont invalides
- Aucun accès au tableau de bord

## Indices

- Inspirez-vous de `tests-exemples/login.spec.js`
- Utilisez des identifiants clairement incorrects
- Pensez à `toBeVisible()` et `toHaveURL()`

---

# Exercice 2 — Déconnexion

## Contexte métier

Après une session de travail, l'utilisateur doit pouvoir se déconnecter proprement pour sécuriser l'accès à l'application sur un poste partagé.

## Objectif

Écrire un test qui vérifie la **déconnexion** d'un compte comptable.

## Fonctionnalités concernées

- Connexion
- Bouton « Déconnexion » dans la barre de navigation
- Retour à la page de login

## Résultat attendu

- Après déconnexion, l'utilisateur est redirigé vers `/login`
- Le formulaire de connexion est à nouveau visible
- Une nouvelle navigation vers `/dashboard` sans reconnexion ne doit pas afficher le tableau de bord

## Indices

- Enchaînez connexion → action → assertion
- Le bouton de déconnexion est accessible par son rôle
