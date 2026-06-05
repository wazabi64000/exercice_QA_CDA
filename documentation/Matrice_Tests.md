# Matrice de tests — ComptaManager

**Application :** https://exercice-qa-cda.vercel.app/  
**Nombre de scénarios :** 40 (fourchette demandée : 30 à 50)

**Légende criticité :** Bloquant | Majeur | Mineur  
**Légende priorité :** P1 (immédiat) | P2 (important) | P3 (ultérieur)

---

## Authentification et session

| ID | Fonctionnalité | Objectif | Prérequis | Étapes (résumé) | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|-----------------|------------------|-----------|----------|
| CT-001 | Connexion | Valider une connexion réussie (Comptable) | Compte comptable actif | Ouvrir /login → saisir identifiants valides → valider | URL /dashboard, titre visible, rôle affiché | Bloquant | P1 |
| CT-002 | Connexion | Refuser des identifiants invalides | Aucun | /login → email/mot de passe incorrects → valider | Reste sur /login, message d'erreur visible | Bloquant | P1 |
| CT-003 | Connexion | Refuser des champs vides | Aucun | /login → valider sans remplir | Pas de redirection dashboard (HTML5 ou erreur) | Majeur | P1 |
| CT-004 | Connexion | Connexion Lecteur | Compte lecteur | Connexion lecteur@compta.local | Dashboard accessible, bandeau lecture seule | Bloquant | P1 |
| CT-005 | Déconnexion | Fermer la session | Comptable connecté | Clic Déconnexion → aller /dashboard | Redirection /login, formulaire visible | Bloquant | P1 |
| CT-006 | Session | Restaurer session au rechargement | Connecté | F5 sur /dashboard | Utilisateur toujours connecté | Majeur | P2 |

## Redirections et routes protégées

| ID | Fonctionnalité | Objectif | Prérequis | Étapes | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|--------|------------------|-----------|----------|
| CT-007 | Redirection | Bloquer dashboard sans auth | Déconnecté | Aller /dashboard | Redirection /login | Bloquant | P1 |
| CT-008 | Redirection | Bloquer factures sans auth | Déconnecté | Aller /invoices | Redirection /login | Bloquant | P1 |
| CT-009 | Redirection | Connecté ne reste pas sur login | Comptable connecté | Aller /login | Redirection /dashboard | Majeur | P2 |
| CT-010 | Redirection | Racine vers dashboard | Connecté | Aller / | URL /dashboard | Mineur | P3 |
| CT-011 | Redirection | URL inconnue | Connecté | Aller /page-inexistante | Redirection /dashboard | Mineur | P3 |

## Rôles et permissions

| ID | Fonctionnalité | Objectif | Prérequis | Étapes | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|--------|------------------|-----------|----------|
| CT-012 | Rôles | Menu Utilisateurs absent (Comptable) | Comptable connecté | Observer la barre de navigation | Pas de lien Utilisateurs | Bloquant | P1 |
| CT-013 | Rôles | Menu Utilisateurs absent (Lecteur) | Lecteur connecté | Observer navigation | Pas de lien Utilisateurs | Bloquant | P1 |
| CT-014 | Rôles | Accès /users refusé (Comptable) | Comptable connecté | Naviguer vers /users | Redirection /dashboard | Bloquant | P1 |
| CT-015 | Rôles | Bandeau lecture seule (Lecteur) | Lecteur connecté | Observer toute page protégée | Bandeau « Mode lecture seule » visible | Majeur | P1 |
| CT-016 | Rôles | Pas de formulaire facture (Lecteur) | Lecteur sur /invoices | Observer la page | Pas de formulaire, pas de boutons action | Bloquant | P1 |
| CT-017 | Rôles | Pas de formulaire dépense (Lecteur) | Lecteur sur /expenses | Observer la page | Pas de formulaire, pas de boutons action | Bloquant | P1 |

## Tableau de bord

| ID | Fonctionnalité | Objectif | Prérequis | Étapes | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|--------|------------------|-----------|----------|
| CT-018 | Dashboard | Afficher les 4 indicateurs | Comptable connecté | Ouvrir /dashboard | 4 cartes visibles avec montants | Bloquant | P1 |
| CT-019 | Dashboard | Total facturé cohérent | Comptable connecté | Lire stat-total-invoiced | Environ 4 600,50 € (données seed) | Majeur | P2 |
| CT-020 | Dashboard | Bénéfice = facturé − dépenses | Comptable connecté | Comparer les 3 montants | Cohérence arithmétique | Majeur | P2 |
| CT-021 | Dashboard | BUG-PEDAGO-10 | Comptable connecté | Lire stat-invoice-count | **Attendu métier : 3** — **Affiché : 99** (bug) | Majeur | P1 |

## Factures — Front

| ID | Fonctionnalité | Objectif | Prérequis | Étapes | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|--------|------------------|-----------|----------|
| CT-022 | Factures | Liste initiale | Comptable sur /invoices | Observer tableau | Au moins 3 lignes seed | Bloquant | P1 |
| CT-023 | Factures | Créer une facture | Comptable | Remplir formulaire unique → Ajouter | Ligne visible avec bon numéro/client | Bloquant | P1 |
| CT-024 | Factures | Supprimer une facture | Comptable | Créer puis Supprimer (confirmer) | Ligne absente du tableau | Majeur | P1 |
| CT-025 | Factures | Modifier une facture | Comptable | Modifier → changer client → OK | Client mis à jour dans tableau | Majeur | P2 |
| CT-026 | Factures | Recherche « Beta » | Comptable | Saisir Beta dans recherche | Une seule ligne Client Beta | Majeur | P1 |
| CT-027 | Factures | Filtre statut Payée | Comptable | Sélectionner Payée | Uniquement factures payées | Majeur | P1 |
| CT-028 | Factures | Doublon numéro | Comptable | Créer FAC-2026-001 existant | Message d'erreur, pas de doublon | Majeur | P2 |
| CT-029 | Factures | Champs obligatoires | Comptable | Soumettre formulaire vide | Pas de création (validation HTML) | Majeur | P2 |

## Dépenses — Front

| ID | Fonctionnalité | Objectif | Prérequis | Étapes | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|--------|------------------|-----------|----------|
| CT-030 | Dépenses | Liste initiale | Comptable sur /expenses | Observer tableau | Lignes seed visibles | Bloquant | P1 |
| CT-031 | Dépenses | Créer une dépense | Comptable | Remplir tous champs → Ajouter | Nouvelle ligne dans tableau | Bloquant | P1 |
| CT-032 | Dépenses | Supprimer une dépense | Comptable | Créer puis supprimer | Ligne absente | Majeur | P2 |

## Rapports

| ID | Fonctionnalité | Objectif | Prérequis | Étapes | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|--------|------------------|-----------|----------|
| CT-033 | Rapports | Afficher agrégats factures | Comptable | /reports | Tableau par statut (3 lignes seed) | Majeur | P2 |
| CT-034 | Rapports | Afficher agrégats dépenses | Comptable | /reports | Tableau par catégorie (3 catégories) | Majeur | P2 |

## Utilisateurs (Admin)

| ID | Fonctionnalité | Objectif | Prérequis | Étapes | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|--------|------------------|-----------|----------|
| CT-035 | Utilisateurs | Menu visible Admin | Admin connecté | Observer navigation | Lien Utilisateurs présent | Bloquant | P1 |
| CT-036 | Utilisateurs | Liste utilisateurs | Admin sur /users | Observer tableau | Au moins 3 comptes démo | Majeur | P2 |
| CT-037 | Utilisateurs | Créer utilisateur | Admin | Formulaire complet → Ajouter | Nouvelle ligne email visible | Majeur | P2 |

## Tests API (à exécuter via outil HTTP ou Playwright request)

| ID | Fonctionnalité | Objectif | Prérequis | Étapes | Résultat attendu | Criticité | Priorité |
|----|----------------|----------|-----------|--------|------------------|-----------|----------|
| CT-038 | API Health | Vérifier disponibilité API | Aucun | GET /health | 200, status ok | Bloquant | P1 |
| CT-039 | API Auth | Login + token | Compte valide | POST /auth/login | 200 + token JWT | Bloquant | P1 |
| CT-040 | API Rôles | Lecteur interdit POST facture | Token lecteur | POST /invoices | 403, message rôle | Bloquant | P1 |
| CT-041 | API Validation | Champs manquants facture | Token comptable | POST /invoices {} | 400 champs manquants | Majeur | P1 |
| CT-042 | API Stats | Cohérence dashboard | Token comptable | GET /dashboard/stats | invoice_count=3, totaux corrects | Majeur | P1 |
| CT-043 | API Users | Lecteur interdit GET users | Token lecteur | GET /users | 403 Accès refusé | Bloquant | P1 |
| CT-044 | API Auth | Sans token → 401 | Aucun | GET /auth/me | 401 Authentification requise | Bloquant | P1 |

---

## Synthèse par type de test

| Type | Scénarios |
|------|-----------|
| Front — connexion / session | CT-001 à CT-006 |
| Front — redirections | CT-007 à CT-011 |
| Front — rôles | CT-012 à CT-017 |
| Front — dashboard | CT-018 à CT-021 |
| Front — factures | CT-022 à CT-029 |
| Front — dépenses | CT-030 à CT-032 |
| Front — rapports | CT-033 à CT-034 |
| Front — utilisateurs | CT-035 à CT-037 |
| API | CT-038 à CT-044 |

**Total : 44 scénarios**

---

## Comptes recommandés par scénario

| Compte | Scénarios principaux |
|--------|---------------------|
| comptable@compta.local | CT-001, CT-005, CT-012 à CT-034, CT-038 à CT-042 |
| lecteur@compta.local | CT-004, CT-013 à CT-017, CT-040, CT-043 |
| admin@compta.local | CT-035 à CT-037 (si connexion OK sur l'environnement) |
