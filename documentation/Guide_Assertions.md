# Guide des assertions — ComptaManager / Playwright

Ce document explique **pourquoi** on vérifie quelque chose, **ce que** ça valide, et **comment éviter les erreurs** — sans fournir de scripts complets.

**Application cible :** https://exercice-qa-cda.vercel.app/

---

## 1. Qu'est-ce qu'une assertion ?

Une assertion est une **vérification automatique** : le test compare le comportement réel de l'application avec le comportement attendu.

En Playwright, on utilise principalement `expect(...)`.

Si l'assertion échoue → le test est **rouge** → il y a un bug ou le test est mal écrit.

---

## 2. Quand vérifier quoi ?

| Type de vérification | Quand l'utiliser | Exemple ComptaManager |
|---------------------|------------------|----------------------|
| **Visibilité** | Un élément doit apparaître ou disparaître | Le bandeau lecture seule pour le Lecteur |
| **Texte** | Un message ou libellé précis | « Identifiants invalides » après mauvais login |
| **Valeur** | Contenu d'un champ ou compteur | Montant 4 600,50 € sur le dashboard |
| **URL** | Navigation correcte | `/dashboard` après connexion |
| **Redirection** | Accès interdit renvoie ailleurs | `/users` → `/dashboard` pour Comptable |
| **Erreur** | Échec métier affiché | Doublon numéro de facture |
| **Succès** | Action réussie visible | Nouvelle ligne dans le tableau factures |
| **Absence** | Élément ne doit pas exister | Pas de `invoice-form` pour Lecteur |
| **API** | Réponse HTTP et JSON | GET /health → 200, status ok |

---

## 3. Guide EXPECT — assertions courantes

### 3.1 Vérifier qu'un utilisateur est connecté

**Pourquoi :** confirmer que l'authentification a fonctionné.

**Ce que ça valide :** présence du nom/rôle dans la barre, accès au dashboard.

**Assertions attendues (en mots) :**
- Le titre « Tableau de bord » est visible
- Le texte du rôle (ex. « Comptable ») est visible dans `user-info`
- L'URL contient `/dashboard`

**Erreurs fréquentes :**
- Vérifier la connexion avant la fin du chargement (`loading` encore affiché)
- Confondre texte du rôle et texte du nom

**Bonnes pratiques :**
- Attendre la disparition de `dashboard-loading` ou `loading`
- Utiliser `getByRole('heading')` ou `getByTestId('user-info')`

---

### 3.2 Vérifier qu'un bouton existe et est utilisable

**Pourquoi :** l'utilisateur doit pouvoir agir (connexion, ajout, suppression).

**Ce que ça valide :** le bouton est visible et cliquable.

**Assertions attendues :**
- Le bouton « Se connecter » est visible
- Le bouton « Ajouter » est visible pour le Comptable
- Le bouton « Supprimer » est **absent** pour le Lecteur

**Erreurs fréquentes :**
- Cliquer avant que le bouton soit enabled
- Cibler un mauvais bouton (plusieurs « Ajouter »)

**Bonnes pratiques :**
- `getByRole('button', { name: '...' })` avec un nom exact
- `getByTestId('invoice-submit')` quand le testid existe

---

### 3.3 Vérifier qu'une donnée est créée

**Pourquoi :** une action utilisateur doit persister en base et s'afficher.

**Ce que ça valide :** la nouvelle facture/dépense apparaît dans le tableau.

**Assertions attendues :**
- Une ligne contenant le numéro de facture créé est visible
- Le client saisi apparaît dans la cellule
- Le nombre de lignes a augmenté (optionnel)

**Erreurs fréquentes :**
- Numéro de facture fixe → conflit si test relancé (utiliser un identifiant unique)
- Ne pas attendre le rechargement du tableau après submit

**Bonnes pratiques :**
- Générer un numéro unique (timestamp) — **l'apprenant code cette logique**
- Cibler `invoice-row-*` ou le texte dans le tableau

---

### 3.4 Vérifier qu'une API répond correctement

**Pourquoi :** le front dépend de l'API ; tester l'API isole les bugs backend.

**Ce que ça valide :** code HTTP, structure JSON, valeurs métier.

**Assertions attendues :**
- Statut HTTP 200 pour GET /health
- Corps contient `status: "ok"`
- POST login comptable → 200 et présence d'un `token`
- POST facture en tant que lecteur → 403

**Erreurs fréquentes :**
- Oublier le préfixe `/_/backend/api` sur Vercel
- Ne pas envoyer le header Authorization

**Bonnes pratiques :**
- Tester health avant les tests longs
- Stocker le token dans une variable — **écrit par l'apprenant**

---

### 3.5 Vérifier qu'une redirection fonctionne

**Pourquoi :** la sécurité et l'UX dépendent des bonnes pages affichées.

**Ce que ça valide :** l'URL finale et le contenu de la page cible.

**Assertions attendues :**
- Après login : URL se termine par `/dashboard`
- Sans auth : visite `/invoices` → URL `/login`
- Comptable sur `/users` → URL `/dashboard`

**Erreurs fréquentes :**
- `toHaveURL` trop strict (query params, trailing slash)
- Utiliser une regex ou `toContain` partiel

**Bonnes pratiques :**
- `expect(page).toHaveURL(/\/login/)` ou URL exacte selon le cas
- Vérifier aussi un élément caractéristique de la page cible

---

### 3.6 Vérifier qu'un rôle est correctement appliqué

**Pourquoi :** erreur de droits = fuite de données ou modification non autorisée.

**Ce que ça valide :** UI et API cohérentes avec le rôle.

**Assertions attendues (Lecteur) :**
- `read-only-banner` visible
- `invoice-form` non visible
- `nav-users` non visible
- API POST facture → 403

**Assertions attendues (Comptable) :**
- Formulaire factures visible
- `nav-users` non visible

**Erreurs fréquentes :**
- Tester les rôles avec le mauvais compte
- Ne tester que l'UI sans l'API

---

### 3.7 Vérifier un message d'erreur

**Pourquoi :** l'utilisateur doit comprendre pourquoi l'action a échoué.

**Assertions attendues :**
- Zone `login-error` visible après mauvais mot de passe
- Texte contient « Identifiants invalides »
- Alert danger visible après doublon facture (pas de testid — utiliser `getByText` ou rôle alert)

---

### 3.8 Vérifier un calcul ou indicateur (dashboard)

**Pourquoi :** les décisions métier reposent sur les chiffres.

**Assertions attendues :**
- `stat-total-invoiced` affiche un montant en euros
- `stat-profit` cohérent avec facturé − dépenses (via API ou UI)
- **BUG-PEDAGO-10 :** `stat-invoice-count` devrait afficher 3 — test **doit échouer** tant que le bug existe

**Pourquoi un test qui échoue est utile ici :** il **prouve** le bug pour le rapport.

---

## 4. Tableau récapitulatif expect → intention

| Intention métier | Type d'assertion Playwright (à rechercher dans la doc) |
|------------------|--------------------------------------------------------|
| Élément affiché | `toBeVisible()` |
| Élément caché | `not.toBeVisible()` ou `toHaveCount(0)` |
| Texte exact | `toHaveText()` / `toContainText()` |
| URL | `toHaveURL()` |
| Valeur champ | `toHaveValue()` |
| Nombre d'éléments | `toHaveCount(n)` |
| Réponse API | `expect(response.status()).toBe(200)` |
| JSON API | `expect(body.invoice_count).toBe(3)` |

*L'apprenant consulte `docs/playwright-cheatsheet.md` (local) ou la doc Playwright officielle pour la syntaxe exacte.*

---

## 5. Erreurs fréquentes des débutants

1. **Assertion trop tôt** — pas d'attente du chargement réseau
2. **Sélecteur fragile** — CSS complexe au lieu de `data-testid` ou rôles ARIA
3. **Données partagées** — tests qui se marchent dessus (même numéro de facture)
4. **Tester localhost alors que la consigne dit Vercel** — configurer `BASE_URL`
5. **Confondre bug et test cassé** — BUG-PEDAGO-10 : le test correct **échoue** jusqu'à correction du code

---

## 6. Bonnes pratiques

- Une assertion = une intention claire (lisible dans le nom du test)
- Préférer `getByRole`, `getByLabel`, `getByTestId` (ordre recommandé Playwright)
- Regrouper les tests par fonctionnalité (`test.describe`)
- Utiliser `beforeEach` pour la connexion — **modèle dans tests-exemples/**
- Documenter les bugs dans un rapport séparé (voir Guide_Rapport_Bug.md)
