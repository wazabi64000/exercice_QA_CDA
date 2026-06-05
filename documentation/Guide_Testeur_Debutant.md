# Guide du testeur débutant — ComptaManager

**Objectif :** vous apprendre à **préparer** vos tests Playwright, pas à les recevoir tout faits.

**Application :** https://exercice-qa-cda.vercel.app/

---

## 1. Votre mission

Vous n'êtes pas ici pour exécuter une recette écrite par quelqu'un d'autre. Vous devez :

1. Comprendre ce que fait l'application
2. Identifier ce qui mérite d'être testé
3. Écrire vos propres scénarios
4. Choisir les bonnes vérifications (assertions)
5. Interpréter les résultats (vert / rouge)

Les fichiers dans `tests-exemples/` sont des **modèles à étudier**, pas à copier-coller.

---

## 2. Comment analyser une fonctionnalité

### Étape 1 — Lire le cahier de recette

Ouvrez `Cahier_Recette.md` pour la fonctionnalité concernée. Repérez :
- À quoi elle sert (description métier)
- Qui peut l'utiliser (rôle)
- Le parcours utilisateur étape par étape

### Étape 2 — Explorer manuellement

1. Ouvrez https://exercice-qa-cda.vercel.app/
2. Connectez-vous avec `comptable@compta.local` / `comptable123`
3. Rejouez le parcours à la main
4. Notez ce que vous voyez : boutons, messages, URL

### Étape 3 — Noter les éléments testables

Pour chaque écran, listez :
- Champs de formulaire
- Boutons d'action
- Messages d'erreur possibles
- `data-testid` (inspecteur navigateur → attribut `data-testid`)

### Étape 4 — Croiser avec l'API

Consultez `Guide_API.md` : le front appelle l'API. Un bug peut être côté interface **ou** côté serveur.

---

## 3. Comment construire un scénario

Un bon scénario répond à : **Given / When / Then**

| Partie | Question | Exemple connexion invalide |
|--------|----------|---------------------------|
| **Prérequis (Given)** | Dans quel état commence-t-on ? | Utilisateur non connecté, sur /login |
| **Action (When)** | Que fait l'utilisateur ? | Saisit email/password incorrects, clique Se connecter |
| **Résultat (Then)** | Que doit-on observer ? | Reste sur /login, message d'erreur visible |

Utilisez la `Matrice_Tests.md` comme **inspiration** — réécrivez les étapes avec vos mots avant de coder.

---

## 4. Identifier les assertions

Pour chaque résultat attendu, demandez-vous :

- Est-ce **visible** à l'écran ? → assertion de visibilité
- Est-ce dans l'**URL** ? → assertion d'URL
- Est-ce un **texte précis** ? → assertion de contenu
- Est-ce une **donnée en base** ? → vérifier via l'UI (tableau) ou l'API

Consultez `Guide_Assertions.md` pour le détail par type.

**Règle d'or :** au moins **une assertion** par test, idéalement **2 à 4** ciblées (pas 20 assertions redondantes).

---

## 5. Cas nominaux, erreur et limites

| Type | Description | Exemple ComptaManager |
|------|-------------|----------------------|
| **Nominal (happy path)** | Tout se passe bien | Connexion valide → dashboard |
| **Erreur** | Comportement face à une faute utilisateur | Mauvais mot de passe |
| **Limite / edge** | Cas particulier aux frontières | Numéro de facture déjà existant |
| **Sécurité / rôle** | Droits respectés | Lecteur ne peut pas créer |
| **Régression / bug** | Comportement incorrect connu | Compteur 99 au lieu de 3 |

Chaque exercice dans `exercices/` correspond généralement à **un type** de cas.

---

## 6. Préparer un test Playwright (sans script fourni)

### Checklist avant d'écrire du code

- [ ] J'ai lu l'énoncé de l'exercice
- [ ] J'ai testé manuellement sur https://exercice-qa-cda.vercel.app/
- [ ] Je connais le compte à utiliser
- [ ] Je sais quelle URL de départ utiliser
- [ ] J'ai listé mes assertions en français
- [ ] J'ai repéré les `data-testid` utiles

### Structure de fichier recommandée

Créez **votre** dossier `tests/` (non fourni dans le dépôt) :

```
tests/
  connexion.spec.js      ← exercices 1 et 2
  factures.spec.js       ← exercices 3, 4, 8, 9
  depenses.spec.js       ← exercice 5
  roles.spec.js          ← exercices 6 et 7
  bugs.spec.js           ← exercice 10
```

### Configuration URL

| Environnement | Commande |
|---------------|----------|
| Local | `npx playwright test` (démarre serveurs automatiquement) |
| Vercel | `BASE_URL=https://exercice-qa-cda.vercel.app npx playwright test tests/...` |

### Étapes de codage (méthode)

1. Importer `test` et `expect` depuis `@playwright/test`
2. Décrire le groupe : `test.describe('...', () => { ... })`
3. Un `test('nom clair', async ({ page }) => { ... })` par scénario
4. `await page.goto('/login')` — chemin relatif grâce à `baseURL`
5. Interagir : `fill`, `click`, `selectOption`
6. Vérifier : `await expect(...).toBeVisible()` etc.

**Ne copiez pas** `tests-exemples/` mot pour mot : changez les noms, structurez vos `describe`, ajoutez vos cas.

---

## 7. Tests API pour débutants

Même sans maîtriser le front, vous pouvez vérifier l'API :

1. Health check (pas d'auth)
2. Login → récupérer token
3. Appel protégé avec token
4. Appel interdit (lecteur + POST)

Référez-vous aux scénarios **CT-038 à CT-044** dans `Matrice_Tests.md`.

Outil possible : curl, Postman, ou `request` de Playwright — **vous composez la requête**.

---

## 8. Tests front par thème

| Thème | Ce qu'il faut maîtriser | Fichier exercice |
|-------|-------------------------|------------------|
| Connexion / déconnexion | URL, messages, session | exercice-01 |
| Factures CRUD + filtres | Formulaires, tableaux, testid | exercice-02 |
| Dépenses | Création, tableau | exercice-03 |
| Rôles | Visibilité menus, bandeau | exercice-04 |
| Bug volontaire | Assertion qui échoue = preuve | exercice-05 |

---

## 9. Après l'exécution

```bash
npx playwright test tests/votre-fichier.spec.js
npm run report
```

- **Vert** : le comportement correspond à vos assertions
- **Rouge** : bug réel OU test mal écrit OU données environnement

En cas d'échec sur BUG-PEDAGO-10 : c'est **normal** tant que le bug n'est pas corrigé — rédigez un rapport de bug (`Guide_Rapport_Bug.md`).

---

## 10. Ressources du projet

| Document | Usage |
|----------|-------|
| Cahier_Recette.md | Comportement attendu détaillé |
| Matrice_Tests.md | 44 idées de scénarios |
| Guide_API.md | Endpoints et codes HTTP |
| Guide_Assertions.md | Quoi vérifier et pourquoi |
| Guide_Rapport_Bug.md | Formaliser un défaut |
| Checklist_Recette.md | Avant de rendre sa copie |
| tests-exemples/*.spec.js | Modèles de syntaxe |
| exercices/*.md | Énoncés sans solution |

---

## 11. Comptes et piège Vercel

| Compte | Usage |
|--------|-------|
| comptable@compta.local | Tests d'écriture factures/dépenses |
| lecteur@compta.local | Tests lecture seule et 403 API |
| admin@compta.local | Gestion utilisateurs — **vérifier si connexion OK sur Vercel** |

Si admin ne fonctionne pas sur Vercel, documentez-le dans votre rapport et testez les rôles admin en local.
