# Cahier de recette — ComptaManager

**URL application :** https://exercice-qa-cda.vercel.app/  
**URL API :** https://exercice-qa-cda.vercel.app/_/backend/api  
**Version :** recette formation CDA — Playwright  
**Date :** juin 2026

---

## 1. Présentation de l'application

ComptaManager est une application web de gestion comptable interne. Elle permet de consulter un tableau de bord, gérer des factures et des dépenses, consulter des rapports agrégés, et (pour les administrateurs) gérer les utilisateurs.

### Rôles métier

| Rôle | Profil | Droits |
|------|--------|--------|
| **Administrateur** | Responsable IT / direction | Lecture + écriture sur factures et dépenses + gestion des utilisateurs |
| **Comptable** | Opérateur comptable | Lecture + écriture sur factures et dépenses |
| **Lecteur** | Consultant, auditeur externe | Lecture seule — aucune création, modification ou suppression |

### Parcours principaux

1. Connexion → Tableau de bord → Navigation (Factures, Dépenses, Rapports, Utilisateurs*)
2. Création / modification / suppression de factures (Admin, Comptable)
3. Création / modification / suppression de dépenses (Admin, Comptable)
4. Consultation en lecture seule (Lecteur)
5. Déconnexion

\* Menu Utilisateurs visible uniquement pour l'Administrateur.

---

## 2. Authentification — Connexion

### Description métier

La connexion protège l'accès aux données comptables. Seuls les utilisateurs enregistrés en base peuvent entrer dans l'application.

**Qui peut l'utiliser :** tout visiteur non connecté.

### Parcours utilisateur

1. L'utilisateur ouvre https://exercice-qa-cda.vercel.app/login
2. Il voit le titre « ComptaManager » et le formulaire
3. Il saisit son email
4. Il saisit son mot de passe
5. Il clique sur « Se connecter »
6. En cas de succès → redirection vers `/dashboard`
7. En cas d'échec → message d'erreur, reste sur `/login`

### Éléments à vérifier

- Titre de page visible
- Champs email et mot de passe présents
- Bouton « Se connecter » cliquable
- Message d'erreur en cas d'identifiants invalides
- Redirection vers le tableau de bord après connexion réussie
- Nom et rôle affichés dans la barre de navigation

### Assertions attendues (sans code)

- La page de connexion s'affiche correctement
- Après une connexion valide, l'URL contient `/dashboard`
- Le titre « Tableau de bord » est visible
- Le rôle de l'utilisateur apparaît dans la barre (ex. « Comptable »)
- Après une connexion invalide, l'utilisateur reste sur `/login`
- Un message d'erreur est affiché (ex. « Identifiants invalides »)

### Sélecteurs potentiels

- `login-title`, `login-email`, `login-password`, `login-submit`, `login-error`
- Rôles accessibles : bouton « Se connecter », label « Email », label « Mot de passe »
- `user-info` après connexion

### Risques fonctionnels

- Message d'erreur trop vague ou absent
- Redirection vers le dashboard malgré un échec
- Session conservée après fermeture du navigateur (token localStorage)
- Compte admin indisponible sur Vercel (401) — bloquer les tests admin tant que non corrigé

### Messages

| Situation | Message attendu |
|-----------|-----------------|
| Champs vides (API) | « Email et mot de passe requis » |
| Mauvais identifiants | « Identifiants invalides » |
| Erreur réseau | « Connexion impossible » (fallback UI) |

---

## 3. Authentification — Déconnexion

### Description métier

La déconnexion permet de fermer la session sur un poste partagé. Elle supprime le jeton côté navigateur.

**Qui peut l'utiliser :** tout utilisateur connecté.

### Parcours utilisateur

1. L'utilisateur est connecté (n'importe quelle page protégée)
2. Il clique sur « Déconnexion » dans la barre
3. Le jeton est supprimé du navigateur
4. S'il tente d'accéder à `/dashboard` sans se reconnecter → redirection `/login`

### Éléments à vérifier

- Bouton déconnexion visible quand connecté
- Formulaire de connexion réapparaît après déconnexion
- Accès au dashboard bloqué sans nouvelle connexion

### Assertions attendues

- Après déconnexion, navigation vers `/login` possible
- Le formulaire de connexion est à nouveau visible
- Une visite directe de `/dashboard` sans connexion redirige vers `/login`

### Sélecteurs potentiels

- `logout-button`, `login-title`, `login-email`

### Risques fonctionnels

- L'utilisateur reste « connecté » visuellement après déconnexion
- Le bouton déconnexion absent pour certains rôles

---

## 4. Redirections et protection des routes

### Description métier

L'application empêche l'accès aux pages protégées sans authentification et restreint certaines pages par rôle.

### Matrice des redirections

| Situation | Comportement attendu |
|-----------|---------------------|
| Non connecté → `/dashboard` | Redirection `/login` |
| Non connecté → `/invoices` | Redirection `/login` |
| Connecté → `/login` | Redirection `/dashboard` |
| Comptable ou Lecteur → `/users` | Redirection `/dashboard` |
| URL inconnue (`/xyz`) | Redirection `/dashboard` (puis contrôle auth) |
| Racine `/` | Redirection `/dashboard` |

### Assertions attendues

- L'URL finale correspond au comportement attendu
- Le contenu affiché correspond à la page autorisée
- Un lecteur ne voit jamais le formulaire utilisateurs

### Sélecteurs potentiels

- `loading` (écran de chargement session)
- `nav-users` (absent si non admin)
- `page-title`

### Risques fonctionnels

- Accès direct par URL contournant les droits
- Flash de contenu protégé avant redirection

---

## 5. Tableau de bord

### Description métier

Vue synthétique de l'activité comptable : nombre de factures, montants facturés, dépenses et bénéfice.

**Qui peut l'utiliser :** tous les rôles connectés.

### Parcours utilisateur

1. Connexion réussie → arrivée sur `/dashboard`
2. Affichage d'un indicateur de chargement
3. Affichage de 4 cartes statistiques

### Données de référence (API — correctes)

| Indicateur | Valeur attendue (données seed) |
|------------|-------------------------------|
| Nombre de factures (API) | 3 |
| Total facturé | 4 600,50 € |
| Total dépenses | 255,49 € |
| Bénéfice | 4 345,01 € |

### BUG-PEDAGO-10 (volontaire)

L'interface affiche **99** dans « Nombre de factures » (`stat-invoice-count`) au lieu de **3**. Les autres indicateurs sont corrects.

### Éléments à vérifier

- Titre « Tableau de bord »
- 4 cartes : Nombre de factures, Total facturé, Total dépenses, Bénéfice
- Format monétaire français (€)
- Cohérence bénéfice = facturé − dépenses (côté API)

### Assertions attendues

- Le tableau de bord est visible après connexion
- Chaque carte statistique est affichée
- Les montants monétaires sont au format attendu
- **Exercice bug :** le compteur factures devrait être 3 mais affiche 99

### Sélecteurs potentiels

- `dashboard-loading`, `page-title`, `stat-invoice-count`, `stat-total-invoiced`, `stat-total-expenses`, `stat-profit`

### Risques fonctionnels

- Statistiques figées ou incorrectes
- Bug pédagogique non détecté par les apprenants
- Chargement infini si API indisponible

---

## 6. Factures — Liste, recherche et filtrage

### Description métier

Gestion du portefeuille de factures clients : consultation, recherche par numéro ou client, filtre par statut.

**Qui peut l'utiliser :** tous les rôles (lecture). Écriture : Admin et Comptable uniquement.

### Parcours utilisateur — Consultation

1. Clic sur « Factures » dans le menu
2. Affichage du tableau des factures
3. (Optionnel) Saisie dans « Rechercher (numéro ou client) »
4. (Optionnel) Sélection d'un statut dans la liste déroulante

### Parcours utilisateur — Création (Admin / Comptable)

1. Remplir Numéro, Client, Date, Montant, Statut
2. Cliquer « Ajouter »
3. La facture apparaît dans le tableau
4. Le formulaire se réinitialise

### Parcours utilisateur — Modification / Suppression

1. Cliquer « Modifier » sur une ligne → formulaire prérempli, bouton « OK »
2. Cliquer « Supprimer » → confirmation navigateur → ligne disparaît

### Validations

| Champ | Règle |
|-------|-------|
| Numéro | Obligatoire, unique en base |
| Client | Obligatoire |
| Date | Obligatoire |
| Montant | Obligatoire, numérique |
| Statut | Brouillon (défaut), Payée, En attente |

### Cas de test métier documentés

- Recherche « Beta » → uniquement FAC-2026-002 (Client Beta)
- Filtre « Payée » → uniquement FAC-2026-001
- Numéro en double → erreur « Numéro de facture déjà existant »

### Assertions attendues

- Le tableau affiche les colonnes Numéro, Client, Date, Montant, Statut
- Une facture créée apparaît dans le tableau
- Une facture supprimée n'apparaît plus
- La recherche réduit le nombre de lignes affichées
- Le filtre par statut ne montre que les factures correspondantes
- Le lecteur ne voit pas le formulaire ni les boutons Modifier/Supprimer

### Sélecteurs potentiels

- `invoice-search`, `invoice-status-filter`, `invoices-table`, `invoice-row-{id}`
- `invoice-form`, `invoice-number`, `invoice-client`, `invoice-date`, `invoice-amount`, `invoice-status`, `invoice-submit`
- `invoice-edit-{id}`, `invoice-delete-{id}`

### Risques fonctionnels

- Doublon de numéro accepté
- Suppression sans confirmation
- Filtre qui ne se réinitialise pas
- Message d'erreur sans `data-testid` (difficile à automatiser)

---

## 7. Dépenses

### Description métier

Suivi des dépenses de l'entreprise par libellé, catégorie, date et montant.

**Qui peut l'utiliser :** lecture pour tous ; écriture Admin et Comptable.

### Parcours utilisateur — Création

1. Menu « Dépenses »
2. Remplir Libellé, Catégorie, Date, Montant
3. Cliquer « Ajouter »
4. Ligne visible dans le tableau

### Validations

Tous les champs sont obligatoires côté formulaire HTML et API.

### Assertions attendues

- La dépense créée apparaît dans le tableau avec les bonnes valeurs
- Le lecteur ne voit pas le formulaire
- Les boutons d'action sont absents pour le lecteur

### Sélecteurs potentiels

- `expense-form`, `expense-label`, `expense-category`, `expense-date`, `expense-amount`, `expense-submit`
- `expenses-table`, `expense-row-{id}`, `expense-edit-{id}`, `expense-delete-{id}`

### Risques fonctionnels

- Erreurs API non affichées à l'écran (pas de zone d'erreur UI)
- Montants mal formatés

---

## 8. Rapports

### Description métier

Vue agrégée : factures groupées par statut, dépenses groupées par catégorie.

**Qui peut l'utiliser :** tous les rôles connectés.

### Parcours utilisateur

1. Menu « Rapports »
2. Chargement des données
3. Affichage de deux tableaux

### Assertions attendues

- Titre « Rapports » visible
- Tableau « Factures par statut » présent (`reports-invoices`)
- Tableau « Dépenses par catégorie » présent (`reports-expenses`)
- Les totaux correspondent aux données seed (3 statuts factures, 3 catégories dépenses)

### Sélecteurs potentiels

- `reports-loading`, `page-title`, `reports-invoices`, `reports-expenses`

### Risques fonctionnels

- Tableaux vides si API en erreur
- Incohérence avec le tableau de bord

---

## 9. Utilisateurs (Administrateur uniquement)

### Description métier

Gestion des comptes : création, modification, suppression, attribution de rôle.

**Qui peut l'utiliser :** Administrateur uniquement (UI + API).

### Parcours utilisateur

1. Menu « Utilisateurs » (visible seulement si Admin)
2. Liste des utilisateurs
3. Création via formulaire (email, mot de passe, nom, rôle)
4. Modification / suppression via boutons ligne

### Règles métier

- Impossible de supprimer son propre compte (API 400)
- Rôles valides : Administrateur, Comptable, Lecteur

### Assertions attendues

- Le menu Utilisateurs est absent pour Comptable et Lecteur
- Accès URL `/users` en tant que Comptable → redirection dashboard
- Un administrateur voit la liste et le formulaire
- Création d'utilisateur → nouvelle ligne dans le tableau

### Sélecteurs potentiels

- `nav-users`, `user-form`, `user-email`, `user-password`, `user-fullname`, `user-role`, `user-submit`
- `users-table`, `user-row-{id}`, `user-edit-{id}`, `user-delete-{id}`

### Risques fonctionnels

- Élévation de privilèges
- Suppression du dernier administrateur
- Compte admin indisponible sur Vercel

---

## 10. Mode lecture seule (Lecteur)

### Description métier

Le lecteur consulte les données sans pouvoir les modifier. Un bandeau d'avertissement rappelle cette restriction.

### Parcours utilisateur

1. Connexion avec lecteur@compta.local
2. Bandeau jaune « Mode lecture seule »
3. Navigation Factures / Dépenses → listes visibles, pas de formulaire

### Assertions attendues

- `read-only-banner` visible
- Pas de `invoice-form`, pas de `expense-form`
- Pas de boutons Modifier / Supprimer dans les tableaux
- Les listes de factures et dépenses restent consultables

### Sélecteurs potentiels

- `read-only-banner`, absence de `invoice-submit`, `expense-submit`

### Risques fonctionnels

- Boutons d'écriture visibles mais API refuse (403) — mauvaise UX
- Bandeau absent

---

## 11. Navigation globale

### Éléments communs

- `app-title` → lien vers dashboard
- Liens : Tableau de bord, Factures, Dépenses, Rapports, Utilisateurs (conditionnel)
- `user-info` : « Prénom Nom (Rôle) »

### Assertions attendues

- Chaque lien mène à la bonne URL
- Le lien actif est mis en évidence (classe Bootstrap `active`)
- Le titre ComptaManager ramène au dashboard

---

## Annexe — Environnements

| Environnement | URL frontend | URL API |
|---------------|--------------|---------|
| Recette Vercel | https://exercice-qa-cda.vercel.app/ | https://exercice-qa-cda.vercel.app/_/backend/api |
| Local | http://localhost:5180 | http://localhost:3001/api (proxy Vite `/api`) |

Pour Playwright en local : `BASE_URL=http://localhost:5180`  
Pour Playwright sur Vercel : `BASE_URL=https://exercice-qa-cda.vercel.app`
