# Exercices 6 et 7 — Rôles

**Application de recette :** https://exercice-qa-cda.vercel.app/  
**Documentation :** `documentation/Cahier_Recette.md` §4, §9, §10, scénarios CT-012 à CT-017

---

# Exercice 6 — Contrôle des rôles

## Contexte métier

ComptaManager gère trois rôles avec des droits différents :

| Rôle | Droits |
|------|--------|
| Administrateur | Accès complet, gestion des utilisateurs |
| Comptable | Factures et dépenses en lecture/écriture |
| Lecteur | Consultation uniquement |

## Objectif

Écrire un test vérifiant que **chaque rôle n'accède qu'aux fonctions autorisées**.

## Fonctionnalités concernées

- Menu de navigation
- Pages `/users`, `/invoices`, `/expenses`, `/reports`

## Résultat attendu

- L'**administrateur** voit le lien « Utilisateurs » et peut y accéder
- Le **comptable** ne voit pas le lien « Utilisateurs »
- Le **lecteur** voit un bandeau « Mode lecture seule »

## Piste de test

Créez au minimum trois scénarios (un par rôle) ou un test paramétré.

---

# Exercice 7 — Lecteur ne peut pas modifier une facture

## Contexte métier

Le rôle Lecteur est réservé à la consultation des données financières. Aucune création, modification ou suppression ne doit être possible.

## Objectif

Écrire un test prouvant qu'un **lecteur ne peut pas modifier** les factures.

## Fonctionnalités concernées

- Connexion en tant que lecteur
- Page `/invoices`

## Résultat attendu

- Le formulaire de création de facture n'est **pas visible**
- Les boutons « Modifier » et « Supprimer » ne sont **pas présents** dans le tableau
- Le lecteur peut toutefois **consulter** la liste des factures existantes

## Compte de test

- Email : `lecteur@compta.local`
- Mot de passe : `lecteur123`
