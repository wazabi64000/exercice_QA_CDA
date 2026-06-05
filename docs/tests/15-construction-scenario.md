# 15 — Construction d'un scénario de test

Méthodologie pour passer du besoin métier à un test Playwright structuré, sans recevoir la solution complète.

Application : https://exercice-qa-cda.vercel.app/

---

## Vue d'ensemble du processus

```
Besoin métier
    → Parcours utilisateur
    → Données de test
    → Actions
    → Vérifications
    → Assertions Playwright (écrites par l'apprenant)
```

Chaque étape produit un livrable intermédiaire rédigé avant le code.

---

## Étape 1 — Identifier le besoin

**Question :** que doit garantir ce test pour le métier ?

**Exemple :** « Un comptable doit pouvoir enregistrer une facture et la retrouver dans la liste. »

**Sources :**

- Cahier de recette (`02-analyse-application.md`)
- Énoncé d'exercice dans `exercices/`
- Matrice `16-matrice-tests.md`

**Livrable :** une phrase d'objectif claire, sans jargon technique.

**Erreur à éviter :** « Tester la page factures » — trop vague.

---

## Étape 2 — Identifier le parcours utilisateur

**Question :** quelles actions enchaînées un humain réalise-t-il ?

**Modèle :**

| # | Action |
|---|--------|
| 1 | Ouvrir l'application |
| 2 | Se connecter |
| 3 | Aller sur Factures |
| 4 | Remplir le formulaire |
| 5 | Valider |
| 6 | Observer le tableau |

**Livrable :** liste numérotée des étapes, du point d'entrée au résultat final.

**Point d'attention :** inclure les prérequis (être connecté, bon rôle).

---

## Étape 3 — Identifier les données

**Question :** quelles valeurs saisir ? Sont-elles uniques ?

| Type | Stratégie ComptaManager |
|------|----------------------|
| Compte | comptable@compta.local pour écriture |
| Numéro facture | Préfixe + horodatage pour unicité |
| Client | Nom explicite « Client Test QA » |
| Date | Date du jour ou fixe ISO |
| Montant | Valeur décimale simple (100.50) |

**Livrable :** tableau des données par champ.

**Risque :** réutiliser FAC-2026-001 provoque un doublon (409).

---

## Étape 4 — Identifier les actions

**Question :** quelles interactions techniques correspondent au parcours ?

| Action métier | Interaction type |
|---------------|------------------|
| Ouvrir page | Navigation vers URL |
| Saisir email | Remplir champ |
| Cliquer connexion | Clic bouton |
| Choisir statut | Sélection liste déroulante |

**Livrable :** mapping étape métier → type d'interaction (sans code).

**Référence :** `data-testid` listés dans les documents 03 à 08.

---

## Étape 5 — Identifier les vérifications

**Question :** quels faits observables prouvent le succès ou l'échec ?

**Exemple création facture :**

| # | Vérification |
|---|--------------|
| 1 | URL contient /invoices |
| 2 | Formulaire a été soumis sans erreur bloquante |
| 3 | Une ligne contient le numéro saisi |
| 4 | Le client saisi apparaît dans la ligne |

**Livrable :** liste de contrôles en langage naturel.

---

## Étape 6 — Identifier les assertions

**Question :** comment traduire chaque vérification en assertion Playwright ?

| Vérification | Type d'assertion |
|--------------|------------------|
| Dashboard affiché | Visibilité du titre |
| Message d'erreur | Texte dans zone alert |
| Facture créée | Texte ou ligne visible dans tableau |
| Accès refusé | URL de redirection |

**Livrable :** tableau vérification → type (`visibilité`, `texte`, `URL`, etc.).

Consulter `14-guide-assertions.md` pour le détail.

---

## Fiche scénario complète (modèle)

```
ID          : FAC-002
Titre       : Création de facture par le comptable
Objectif    : Enregistrer une facture et la voir dans la liste
Prérequis   : Comptable non connecté au départ
Données     : numéro FAC-TEST-{ts}, client Client QA, montant 150
Étapes      : [liste numérotée]
Vérifications : [liste]
Assertions  : [types attendus]
Criticité   : Bloquant
Priorité    : P1
```

L'apprenant remplit une fiche par test avant d'ouvrir l'éditeur de code.

---

## Cas nominal vs cas d'erreur

| Type | Construction du scénario |
|------|--------------------------|
| Nominal | Données valides, rôle autorisé, résultat de succès |
| Erreur | Donnée invalide ou rôle interdit, résultat de refus explicite |
| Limite | Valeur frontière (vide, doublon, zéro) |

Ne pas mélanger plusieurs intentions dans un seul test : un scénario = un objectif principal.

---

## Organisation du code (recommandation)

```
tests/
  authentification.spec.js   → scénarios document 03
  navigation.spec.js         → document 04
  roles.spec.js              → document 05
  factures.spec.js           → document 06
  ...
```

Structure interne :

- `test.describe('Module', () => { ... })`
- `test.beforeEach` pour connexion commune
- `test('ID — description', async ({ page }) => { ... })`

Les `tests-exemples/` montrent la syntaxe, pas l'arborescence complète à rendre.

---

## Configuration environnement

| Variable | Valeur locale | Valeur Vercel |
|----------|---------------|---------------|
| BASE_URL | http://localhost:5180 | https://exercice-qa-cda.vercel.app |

Définir BASE_URL avant d'exécuter contre la recette. Le fichier `playwright.config.js` désactive le démarrage local des serveurs si l'URL contient `vercel.app`.

---

## Revue avant exécution

Checklist :

- [ ] L'objectif métier est formulé en une phrase
- [ ] Les prérequis sont explicites (rôle, page de départ)
- [ ] Les données sont uniques si nécessaire
- [ ] Chaque étape du parcours est ordonnée
- [ ] Au moins une vérification métier significative
- [ ] Le type d'assertion est identifié pour chaque vérification
- [ ] Le scénario est traçable vers un ID de la matrice

---

## Exemple guidé sans solution : connexion invalide

| Étape méthode | Remplissage |
|---------------|-------------|
| Besoin | Refuser les identifiants incorrects |
| Parcours | Login → saisie → submit → observation |
| Données | email valide syntaxe, mot de passe faux |
| Actions | goto /login, fill, fill, click |
| Vérifications | reste sur login, erreur visible |
| Assertions | URL, visibilité login-error, texte erreur |

L'apprenant implémente à partir de ce tableau.

---

## Raisonnement du testeur

La construction du scénario est la partie la plus importante. Un script Playwright mal conçu perd du temps ; un scénario bien préparé se code en quelques minutes et se maintient facilement.

En cas d'échec à l'exécution :

1. Le scénario était-il correct ?
2. L'assertion reflète-t-elle le besoin ?
3. L'environnement est-il le bon (Vercel vs local) ?
4. S'agit-il d'un défaut applicatif (rapport d'anomalie) ?

Voir `17-rapport-anomalie.md`.
