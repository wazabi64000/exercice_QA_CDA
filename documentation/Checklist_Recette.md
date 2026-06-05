# Checklist de recette — ComptaManager

**URL :** https://exercice-qa-cda.vercel.app/  
**Usage :** cocher manuellement ou s'en inspirer pour planifier vos tests Playwright.

---

## A. Environnement

- [ ] L'application répond sur https://exercice-qa-cda.vercel.app/
- [ ] L'API health retourne 200 : `/_/backend/api/health`
- [ ] Compte comptable@compta.local fonctionne
- [ ] Compte lecteur@compta.local fonctionne
- [ ] Compte admin@compta.local vérifié (ou incident documenté)

---

## B. Authentification

- [ ] Page login affichée pour visiteur non connecté
- [ ] Connexion valide → dashboard
- [ ] Connexion invalide → message d'erreur, pas de dashboard
- [ ] Déconnexion → accès protégé bloqué
- [ ] Session restaurée après rechargement (token localStorage)

---

## C. Redirections

- [ ] /dashboard sans auth → /login
- [ ] /invoices sans auth → /login
- [ ] /login quand déjà connecté → /dashboard
- [ ] /users en Comptable → /dashboard
- [ ] URL inconnue → /dashboard (si connecté)

---

## D. Rôles

- [ ] Lecteur : bandeau lecture seule visible
- [ ] Lecteur : pas de formulaire factures/dépenses
- [ ] Lecteur : pas de boutons modifier/supprimer
- [ ] Comptable : écriture factures et dépenses OK
- [ ] Comptable : menu Utilisateurs absent
- [ ] Admin : menu Utilisateurs visible (si compte OK)

---

## E. Tableau de bord

- [ ] 4 cartes statistiques visibles
- [ ] Total facturé ~ 4 600,50 €
- [ ] Total dépenses ~ 255,49 €
- [ ] Bénéfice cohérent (facturé − dépenses)
- [ ] BUG-PEDAGO-10 documenté si compteur = 99

---

## F. Factures

- [ ] Liste des 3 factures seed visible
- [ ] Création facture (Comptable)
- [ ] Suppression facture (Comptable)
- [ ] Recherche « Beta » filtre correctement
- [ ] Filtre « Payée » filtre correctement
- [ ] Doublon numéro → erreur
- [ ] Lecteur : lecture seule respectée

---

## G. Dépenses

- [ ] Liste seed visible
- [ ] Création dépense (Comptable)
- [ ] Lecteur : pas d'écriture

---

## H. Rapports

- [ ] Tableau factures par statut
- [ ] Tableau dépenses par catégorie
- [ ] Données cohérentes avec le seed

---

## I. Utilisateurs (Admin)

- [ ] Liste utilisateurs
- [ ] Création utilisateur
- [ ] API /users → 403 pour non-admin

---

## J. API (échantillon)

- [ ] GET /health → 200
- [ ] POST /auth/login → 200 + token
- [ ] GET /auth/me sans token → 401
- [ ] GET /dashboard/stats → invoice_count = 3
- [ ] POST /invoices en Lecteur → 403
- [ ] POST /invoices champs vides → 400

---

## K. Livrables apprenant

- [ ] Dossier `tests/` créé par l'apprenant (pas fourni)
- [ ] Exercices 1 à 10 couverts progressivement
- [ ] Rapport HTML Playwright consulté après exécution
- [ ] Rapport de bug pour exercice 10
- [ ] Aucun copier-coller intégral des tests-exemples

---

## L. Documentation lue

- [ ] Cahier_Recette.md
- [ ] Matrice_Tests.md
- [ ] Guide_Assertions.md
- [ ] Guide_API.md
- [ ] Guide_Testeur_Debutant.md
- [ ] Guide_Rapport_Bug.md

---

**Date de recette :** _______________  
**Testeur :** _______________  
**Environnement :** Vercel / Local  
**Verdict global :** ☐ Conforme  ☐ Non conforme  ☐ Conforme avec réserves

**Réserves / incidents :**

_______________________________________________
