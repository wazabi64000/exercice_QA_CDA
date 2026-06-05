# 14 — Guide des assertions

Document de référence pour comprendre les vérifications dans les tests Playwright.  
Application : https://exercice-qa-cda.vercel.app/

Aucun script complet n'est fourni. Ce guide explique le raisonnement.

---

## Définition

Une assertion est une comparaison entre un état observé et un état attendu. En Playwright, elle s'exprime via `expect(valeur).matcher()`.

Sans assertion, un scénario décrit des actions mais ne valide pas le résultat.

---

## Importance

| Raison | Explication |
|--------|-------------|
| Détection de régression | Alerte si le comportement change |
| Documentation exécutable | Le test décrit ce qui doit être vrai |
| Confiance dans la livraison | Preuve objective pour la recette |
| Traçabilité | Lien entre besoin métier et vérification |

Une assertion mal choisie produit des faux positifs (test vert alors que l'application est incorrecte) ou des faux négatifs (test rouge alors que l'application est correcte).

---

## Quand utiliser une assertion

| Moment | Exemple ComptaManager |
|--------|----------------------|
| Après une action utilisateur | Après clic « Se connecter », vérifier l'URL |
| Après chargement de page | Vérifier que le tableau n'est plus en chargement |
| Après une saisie | Vérifier la présence d'une ligne créée |
| Après un appel API | Vérifier le code HTTP et un champ JSON |

Règle : assertir un fait métier observable, pas un détail d'implémentation interne.

---

## Types de vérifications

### Visibilité

**Question métier :** l'élément attendu est-il affiché à l'utilisateur ?

**Exemples :**

- Le tableau de bord est visible après connexion
- Le bandeau lecture seule est visible pour le Lecteur
- Le formulaire facture est absent pour le Lecteur

**Erreur fréquente :** assertir la visibilité avant la fin du chargement réseau.

**Bonne pratique :** attendre la disparition de `dashboard-loading` ou utiliser les attentes auto-retry de Playwright.

---

### Texte

**Question métier :** le bon message ou libellé est-il affiché ?

**Exemples :**

- Message « Identifiants invalides » après échec de connexion
- Titre « Tableau de bord » sur la page d'accueil
- Nom du client dans la ligne de facture créée

**Erreur fréquente :** assertir un texte exact alors qu'un sous-ensemble suffit (utiliser une correspondance partielle si approprié).

---

### URL

**Question métier :** l'utilisateur est-il sur la bonne page ?

**Exemples :**

- `/dashboard` après connexion
- `/login` après déconnexion ou accès non authentifié
- Pas de `/users` pour un Comptable tentant un accès interdit

**Erreur fréquente :** URL trop stricte (protocole, slash final). Préférer une expression régulière ou une fin de chemin.

---

### Valeur

**Question métier :** le contenu d'un champ ou indicateur est-il correct ?

**Exemples :**

- Champ email contient la valeur saisie avant envoi
- Indicateur `stat-total-invoiced` reflète un montant en euros
- Compteur factures : attendu métier 3 (bug connu affiche 99)

**Erreur fréquente :** comparer un nombre formaté (« 4 600,50 € ») avec un nombre brut — normaliser ou vérifier par sous-chaîne.

---

### Attribut

**Question métier :** l'élément possède-t-il l'état structurel attendu ?

**Exemples :**

- Lien de navigation actif possède la classe `active`
- Champ possède l'attribut `required`
- Bouton désactivé pendant le chargement (si implémenté)

**Usage :** secondaire par rapport aux rôles et labels ; à utiliser quand la visibilité ou le texte ne suffisent pas.

---

### État d'un élément

**Question métier :** l'élément est-il activé, coché, focalisé ?

**Exemples :**

- Bouton submit disponible avant clic
- Option « Payée » sélectionnée dans le filtre
- Case non cochée (si applicable)

---

## Assertions API (hors DOM)

| Vérification | Intention |
|--------------|-----------|
| `status === 200` | Requête réussie |
| `status === 403` | Refus par rôle |
| `body.invoice_count === 3` | Donnée métier correcte |
| Présence de `token` | Authentification réussie |

Ces assertions complètent les tests UI pour les cas non visibles (erreur silencieuse dépenses).

---

## Correspondance besoin métier / assertion

| Besoin métier | Assertion en langage naturel |
|---------------|------------------------------|
| Connexion réussie | Dashboard visible, URL correcte, rôle affiché |
| Connexion refusée | Message d'erreur visible, pas de dashboard |
| Facture créée | Ligne avec numéro visible dans le tableau |
| Lecteur limité | Formulaire absent, bandeau présent |
| API protégée | Code 401 sans token |
| Bug pédagogique | Compteur factures devrait être 3 |

---

## Erreurs fréquentes des débutants

1. **Assertion unique et faible** — vérifier seulement que la page charge, pas le contenu métier
2. **Timing** — ne pas attendre la réponse réseau après un clic
3. **Données partagées** — tests interdépendants provoquant des échecs aléatoires
4. **Sélecteur fragile** — CSS complexe au lieu de rôle ou testid
5. **Confondre bug et test incorrect** — analyser avant de modifier l'assertion

---

## Bonnes pratiques

| Pratique | Justification |
|----------|---------------|
| Préférer getByRole, getByLabel | Résilience et accessibilité |
| Nommer le test selon le comportement | Lisibilité du rapport |
| Une intention principale par test | Diagnostic rapide en cas d'échec |
| Regrouper avec test.describe | Organisation par module |
| Séparer UI et API si nécessaire | Isolation des défauts |

---

## Progression pédagogique

1. Lire ce guide
2. Étudier `tests-exemples/login.spec.js` (exemple de assertions visibilité et URL)
3. Rédiger les assertions en français dans un tableau avant de coder
4. Implémenter progressivement les scénarios de `16-matrice-tests.md`
5. Consulter `15-construction-scenario.md` pour la méthode complète

---

## Référence Playwright

Consultez la documentation officielle Playwright pour la liste des matchers (`toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveValue`, `toHaveCount`, etc.).

Le aide-mémoire local `docs/playwright-cheatsheet.md` complète ce guide si disponible sur le poste de travail.
