# 02 — Analyse de l'application

Ce document décrit ComptaManager du point de vue fonctionnel. Il sert de référence avant d'écrire des scénarios de test.

**URL de recette :** https://exercice-qa-cda.vercel.app/  
**URL API :** https://exercice-qa-cda.vercel.app/_/backend/api

---

## Présentation de ComptaManager

ComptaManager est une application web de gestion comptaire interne. Elle permet de :

- Consulter un tableau de bord synthétique
- Gérer des factures clients
- Gérer des dépenses
- Consulter des rapports agrégés
- Administrer les utilisateurs (rôle Administrateur uniquement)

Architecture :

- Frontend React (Vite), interface Bootstrap
- Backend Express, API REST JSON
- Base MySQL (hébergée en recette)

L'interface expose des attributs `data-testid` sur les éléments principaux pour faciliter l'automatisation.

---

## Rôles utilisateurs

| Rôle | Profil type | Droits lecture | Droits écriture |
|------|-------------|----------------|-----------------|
| Administrateur | Responsable IT | Toutes les pages | Factures, dépenses, utilisateurs |
| Comptable | Opérateur comptable | Toutes sauf gestion utilisateurs | Factures, dépenses |
| Lecteur | Consultant, auditeur | Toutes sauf utilisateurs | Aucun |

Comptes de démonstration documentés :

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Comptable | comptable@compta.local | comptable123 |
| Lecteur | lecteur@compta.local | lecteur123 |
| Administrateur | admin@compta.local | admin123 |

Sur l'environnement Vercel, le compte administrateur peut retourner une erreur 401. Vérifier la connexion sur l'environnement cible avant de tester la gestion des utilisateurs.

---

## Fonctionnalités disponibles

| Module | Route | Description |
|--------|-------|-------------|
| Connexion | `/login` | Authentification email / mot de passe |
| Tableau de bord | `/dashboard` | Indicateurs : factures, montants, bénéfice |
| Factures | `/invoices` | CRUD, recherche, filtre par statut |
| Dépenses | `/expenses` | CRUD |
| Rapports | `/reports` | Agrégats par statut et par catégorie |
| Utilisateurs | `/users` | CRUD réservé à l'Administrateur |

---

## Parcours métier

### Parcours 1 — Connexion et consultation

1. Accès à `/login`
2. Saisie des identifiants
3. Redirection vers `/dashboard`
4. Navigation vers Factures, Dépenses ou Rapports
5. Consultation des données
6. Déconnexion

### Parcours 2 — Saisie comptable

1. Connexion en tant que Comptable
2. Création d'une facture sur `/invoices`
3. Vérification de la présence dans le tableau
4. Création d'une dépense sur `/expenses`
5. Vérification du tableau de bord (montants mis à jour côté API)

### Parcours 3 — Audit en lecture seule

1. Connexion en tant que Lecteur
2. Affichage du bandeau « Mode lecture seule »
3. Consultation des listes sans formulaire d'édition

### Parcours 4 — Administration

1. Connexion en tant qu'Administrateur
2. Accès au menu Utilisateurs
3. Création ou modification d'un compte

---

## Données manipulées

### Factures

| Champ | Type | Contraintes |
|-------|------|-------------|
| Numéro | Texte | Obligatoire, unique |
| Client | Texte | Obligatoire |
| Date | Date | Obligatoire |
| Montant | Nombre décimal | Obligatoire |
| Statut | Liste | Brouillon, Payée, En attente |

Données seed (référence recette) :

| Numéro | Client | Montant | Statut |
|--------|--------|---------|--------|
| FAC-2026-001 | Client Alpha | 1 500,00 EUR | Payée |
| FAC-2026-002 | Client Beta | 2 300,50 EUR | En attente |
| FAC-2026-003 | Client Gamma | 800,00 EUR | Brouillon |

### Dépenses

| Champ | Type | Contraintes |
|-------|------|-------------|
| Libellé | Texte | Obligatoire |
| Catégorie | Texte | Obligatoire |
| Date | Date | Obligatoire |
| Montant | Nombre décimal | Obligatoire |

### Utilisateurs

| Champ | Type | Contraintes |
|-------|------|-------------|
| Email | Texte | Obligatoire |
| Mot de passe | Texte | Obligatoire à la création |
| Nom complet | Texte | Obligatoire |
| Rôle | Liste | Administrateur, Comptable, Lecteur |

### Indicateurs tableau de bord (API — valeurs de référence)

| Indicateur | Valeur seed |
|------------|-------------|
| Nombre de factures | 3 |
| Total facturé | 4 600,50 EUR |
| Total dépenses | 255,49 EUR |
| Bénéfice | 4 345,01 EUR |

**Anomalie connue BUG-PEDAGO-10 :** l'interface affiche 99 factures au lieu de 3 dans la carte « Nombre de factures ». Les autres indicateurs sont cohérents avec l'API.

---

## Risques fonctionnels

| Risque | Impact | Module concerné |
|--------|--------|-----------------|
| Accès sans authentification | Fuite de données comptables | Routes protégées |
| Élévation de privilèges | Modification par un lecteur | Rôles, API |
| Doublon de numéro de facture | Incohérence comptable | Factures |
| Indicateur faux | Mauvaise décision de gestion | Tableau de bord |
| Suppression du propre compte admin | Perte d'administration | Utilisateurs |
| Session non invalidée | Accès sur poste partagé | Authentification |
| Erreur API non affichée | Utilisateur sans retour | Dépenses (pas de zone d'erreur UI) |

---

## Cartographie des routes et protections

| Route | Authentification | Restriction de rôle |
|-------|------------------|---------------------|
| `/login` | Non | — |
| `/dashboard` | Oui | Tous |
| `/invoices` | Oui | Tous (écriture : Admin, Comptable) |
| `/expenses` | Oui | Tous (écriture : Admin, Comptable) |
| `/reports` | Oui | Tous |
| `/users` | Oui | Administrateur uniquement |
| URL inconnue | — | Redirection vers `/dashboard` |

---

## Éléments d'interface utiles pour les tests

La liste complète des `data-testid` est répartie dans les documents 03 à 08. Références transverses :

- Navigation : `nav-dashboard`, `nav-invoices`, `nav-expenses`, `nav-reports`, `nav-users`
- Session : `user-info`, `logout-button`, `read-only-banner`
- Chargement : `loading`, `dashboard-loading`, `reports-loading`

---

## Prochaine étape

Une fois cette analyse comprise, traiter les scénarios détaillés dans l'ordre :

1. `03-tests-authentification.md`
2. `04-tests-navigation.md`
3. `05-tests-roles.md`

Puis les modules métier (factures, dépenses, utilisateurs) et les tests transverses (API, validation, sécurité).
