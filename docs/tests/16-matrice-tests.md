# 16 — Matrice complète des tests

Application : https://exercice-qa-cda.vercel.app/  
**Nombre de scénarios :** 45 (fourchette 30 à 50)

Cette matrice recense les scénarios à implémenter par l'apprenant. Aucun script n'est fourni.

**Priorité :** P1 (immédiat), P2 (important), P3 (secondaire)  
**Criticité :** Bloquant, Majeur, Mineur

---

## Authentification

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-001 | Auth | Connexion valide Comptable | P1 | Bloquant | Login avec identifiants comptable valides | Redirection dashboard, rôle affiché |
| MT-002 | Auth | Connexion valide Lecteur | P1 | Bloquant | Login lecteur | Dashboard + bandeau lecture seule |
| MT-003 | Auth | Connexion invalide | P1 | Bloquant | Mauvais mot de passe | Reste sur login, erreur visible |
| MT-004 | Auth | Email vide | P1 | Majeur | Soumission sans email | Pas de session |
| MT-005 | Auth | Mot de passe vide | P1 | Majeur | Soumission sans mot de passe | Pas de session |
| MT-006 | Auth | Déconnexion | P1 | Bloquant | Clic déconnexion puis accès dashboard | Redirection login |
| MT-007 | Auth | Session expirée | P2 | Majeur | Token expiré | API 401, perte d'accès UI |
| MT-008 | Auth | Déjà connecté sur /login | P2 | Mineur | Accès /login avec session active | Redirection dashboard |

---

## Navigation

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-009 | Navigation | Menu Factures | P1 | Bloquant | Clic nav-invoices | URL /invoices, titre Factures |
| MT-010 | Navigation | Menu Dépenses | P1 | Bloquant | Clic nav-expenses | URL /expenses |
| MT-011 | Navigation | Menu Rapports | P2 | Majeur | Clic nav-reports | URL /reports |
| MT-012 | Navigation | Titre vers dashboard | P2 | Mineur | Clic app-title | URL /dashboard |
| MT-013 | Navigation | URL inexistante | P3 | Mineur | Accès /xyz | Redirection dashboard |
| MT-014 | Navigation | Racine / | P3 | Mineur | Accès / connecté | Redirection dashboard |

---

## Rôles

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-015 | Rôles | Menu users absent Comptable | P1 | Bloquant | Nav comptable | Pas de nav-users |
| MT-016 | Rôles | Accès /users Comptable | P1 | Bloquant | URL directe /users | Redirection dashboard |
| MT-017 | Rôles | Lecteur lecture seule UI | P1 | Bloquant | Pages factures et dépenses | Pas de formulaires |
| MT-018 | Rôles | API POST facture Lecteur | P1 | Bloquant | Requête avec token lecteur | 403 |
| MT-019 | Rôles | API GET users Lecteur | P1 | Bloquant | Requête users | 403 |
| MT-020 | Rôles | Menu users Admin | P2 | Majeur | Nav admin | nav-users visible |

---

## Tableau de bord

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-021 | Dashboard | Affichage indicateurs | P1 | Bloquant | 4 cartes stats | Toutes visibles |
| MT-022 | Dashboard | Total facturé | P2 | Majeur | Valeur seed | Environ 4 600,50 EUR |
| MT-023 | Dashboard | BUG-PEDAGO-10 | P1 | Majeur | Compteur factures | Attendu 3, affiché 99 |
| MT-024 | Dashboard | Cohérence bénéfice | P2 | Majeur | profit = facturé - dépenses | Valeurs cohérentes |

---

## Factures

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-025 | Factures | Liste seed | P1 | Bloquant | Ouverture page | 3 factures seed visibles |
| MT-026 | Factures | Création | P1 | Bloquant | Nouvelle facture numéro unique | Ligne dans tableau |
| MT-027 | Factures | Suppression | P1 | Majeur | Supprimer facture de test | Ligne absente |
| MT-028 | Factures | Modification | P2 | Majeur | Modifier client | Valeur mise à jour |
| MT-029 | Factures | Recherche Beta | P1 | Majeur | Filtre texte Beta | Une ligne Client Beta |
| MT-030 | Factures | Filtre Payée | P1 | Majeur | Filtre statut | FAC-2026-001 seule |
| MT-031 | Factures | Doublon numéro | P2 | Majeur | FAC-2026-001 à nouveau | Erreur, pas de doublon |
| MT-032 | Factures | Champs obligatoires | P2 | Majeur | Submit formulaire vide | Pas de création |

---

## Dépenses

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-033 | Dépenses | Liste seed | P1 | Bloquant | Ouverture page | Lignes seed visibles |
| MT-034 | Dépenses | Création | P1 | Bloquant | Nouvelle dépense | Ligne ajoutée, API 201 |
| MT-035 | Dépenses | Suppression | P2 | Majeur | Supprimer dépense test | Ligne absente |
| MT-036 | Dépenses | Champs obligatoires | P2 | Majeur | Submit incomplet | Pas de création |

---

## Rapports

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-037 | Rapports | Tableau factures par statut | P2 | Majeur | Page rapports | 3 statuts seed |
| MT-038 | Rapports | Tableau dépenses par catégorie | P2 | Majeur | Page rapports | 3 catégories seed |

---

## Utilisateurs

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-039 | Utilisateurs | Liste admin | P2 | Majeur | Page /users admin | Tableau comptes |
| MT-040 | Utilisateurs | Création compte | P2 | Majeur | Nouvel email unique | Ligne ajoutée |
| MT-041 | Utilisateurs | Auto-suppression interdite | P2 | Majeur | DELETE son propre compte | API 400 |

---

## API

| ID | Module | Fonctionnalité | Priorité | Criticité | Description | Résultat attendu |
|----|--------|----------------|----------|-----------|-------------|------------------|
| MT-042 | API | Health check | P1 | Bloquant | GET /health | 200 status ok |
| MT-043 | API | Login et token | P1 | Bloquant | POST login comptable | 200 + token |
| MT-044 | API | Stats dashboard | P1 | Majeur | GET /dashboard/stats | invoice_count = 3 |
| MT-045 | API | Sans authentification | P1 | Bloquant | GET /invoices sans token | 401 |

---

## Sécurité et validation (transversal)

Les scénarios MT-003 à MT-005, MT-017 à MT-019, MT-031, MT-032, MT-036, MT-041, MT-045 couvrent également validation et sécurité. Voir documents 10 et 11 pour le détail.

---

## Répartition par module

| Module | Nombre |
|--------|--------|
| Auth | 8 |
| Navigation | 6 |
| Rôles | 6 |
| Dashboard | 4 |
| Factures | 8 |
| Dépenses | 4 |
| Rapports | 2 |
| Utilisateurs | 3 |
| API | 4 |
| **Total** | **45** |

---

## Comptes par défaut

| Scénarios | Compte |
|-----------|--------|
| MT-001, MT-009 à MT-034, MT-042 à MT-044 | comptable@compta.local |
| MT-002, MT-017 à MT-019 | lecteur@compta.local |
| MT-020, MT-039 à MT-041 | admin@compta.local (si disponible) |
| MT-003 à MT-008, MT-013, MT-045 | aucun ou selon cas |

---

## Utilisation pédagogique

1. Choisir un ID dans la matrice
2. Remplir la fiche de `15-construction-scenario.md`
3. Implémenter le test dans `tests/`
4. Exécuter et documenter les écarts dans `17-rapport-anomalie.md`
5. Cocher la checklist dans les documents de module correspondants
