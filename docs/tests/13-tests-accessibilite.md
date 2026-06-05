# 13 — Tests d'accessibilité

Module : vérifications de base pour utilisateurs et automatisation.  
Application : https://exercice-qa-cda.vercel.app/

Ce document couvre des contrôles manuels et automatisables simples. Pour un audit WCAG complet, des outils spécialisés (axe, Lighthouse) sont nécessaires.

---

## Labels et champs de formulaire

### Page de connexion

| Champ | Label associé | `data-testid` |
|-------|---------------|---------------|
| Email | `<label for="email">` | `login-email` |
| Mot de passe | `<label for="password">` | `login-password` |

**Scénario A11Y-001 :** chaque champ est accessible via `getByLabel('Email')` et `getByLabel('Mot de passe')`.

**Assertions métier :**

- Un utilisateur de lecteur d'écran reçoit le nom du champ
- Playwright peut cibler par label (bonne pratique démontrée dans `tests-exemples/login.spec.js`)

---

### Factures, dépenses, utilisateurs

Les champs utilisent des `<label class="form-label">` associés aux inputs.

**Scénario A11Y-002 :** vérifier la présence de labels textuels pour chaque champ obligatoire des formulaires métier.

**Risque :** champs sans `htmlFor` explicite — vérifier la structure réelle dans le DOM.

---

## Titres et hiérarchie

| Page | Titre principal | Balise |
|------|-----------------|--------|
| Login | ComptaManager | `h1` (`login-title`) |
| Dashboard | Tableau de bord | `h1` (`page-title`) |
| Factures | Factures | `h1` |
| Dépenses | Dépenses | `h1` |
| Rapports | Rapports | `h1` |
| Utilisateurs | Utilisateurs | `h1` |

**Scénario A11Y-003 :** chaque page protégée possède un seul `h1` décrivant la page.

**Assertions métier :**

- La navigation par titres est possible
- `getByRole('heading', { name: '...' })` fonctionne

---

## Boutons

| Bouton | Rôle accessible | Contexte |
|--------|-----------------|----------|
| Se connecter | `button` | Login |
| Déconnexion | `button` | Layout |
| Ajouter / OK | `button` | Formulaires |
| Modifier | `button` | Lignes tableau |
| Supprimer | `button` | Lignes tableau |

**Scénario A11Y-004 :** les actions principales sont des éléments `button` avec texte visible.

**Scénario A11Y-005 :** le bouton submit affiche « Connexion... » pendant le chargement login — état à observer pour le feedback utilisateur.

---

## Navigation clavier

**Scénario A11Y-006 :** parcours login au clavier uniquement.

**Étapes attendues (manuel) :**

1. Tab jusqu'au champ email
2. Tab vers mot de passe
3. Tab vers bouton connexion
4. Entrée pour soumettre

**Assertions métier :**

- Tous les éléments interactifs sont atteignables sans souris
- L'ordre de tabulation est logique (haut vers bas)

**Scénario A11Y-007 :** navigation entre liens du menu via Tab et Entrée.

---

## Attributs ARIA et sémantique

ComptaManager s'appuie principalement sur Bootstrap et la sémantique HTML native :

- `<nav>` pour la barre de navigation
- `<main>` pour le contenu
- `<table>` pour les listes
- `role="alert"` implicite via `alert alert-danger` pour les erreurs

**Scénario A11Y-008 :** le message `login-error` utilise la classe alert Bootstrap — vérifiable par rôle `alert`.

**Point d'attention :** peu d'`aria-label` explicites ; la stratégie repose sur labels et textes visibles.

---

## Contrastes

**Scénario A11Y-009 :** vérification visuelle ou via Lighthouse.

| Élément | Observation |
|---------|-------------|
| Navbar bleue, texte blanc | Contraste généralement suffisant |
| Bandeau lecture seule (warning) | Lisibilité du texte sombre sur fond jaune |
| Messages d'erreur (danger) | Texte sur fond rouge clair |

**Assertions métier :**

- Le texte principal est lisible sans effort sur les combinaisons courantes
- Documenter toute combinaison jugée insuffisante

---

## data-testid et accessibilité

Les `data-testid` facilitent l'automatisation mais ne remplacent pas les labels pour l'accessibilité humaine.

| Usage | Recommandation |
|-------|----------------|
| Tests Playwright | Préférer `getByRole` et `getByLabel` quand possible |
| Tests stabilisés | `getByTestId` en complément |

**Scénario A11Y-010 :** pour chaque test automatisé, justifier le type de sélecteur choisi.

---

## Tableau récapitulatif

| ID | Thème | Priorité |
|----|-------|----------|
| A11Y-001 | Labels login | P1 |
| A11Y-002 | Labels formulaires métier | P2 |
| A11Y-003 | Hiérarchie titres | P2 |
| A11Y-004 | Boutons nommés | P1 |
| A11Y-006 | Clavier login | P2 |
| A11Y-007 | Clavier navigation | P3 |
| A11Y-008 | Alerts erreur | P2 |
| A11Y-009 | Contrastes | P3 |

---

## Risques fonctionnels

| Risque | Impact |
|--------|--------|
| Champ sans label | Exclusion utilisateurs malvoyants |
| Bouton sans texte | Action incompréhensible |
| Ordre tabulation incohérent | Navigation clavier bloquante |
| Contraste insuffisant | Lisibilité réduite |

---

## Raisonnement du testeur

L'accessibilité renforce la qualité globale et améliore la robustesse des sélecteurs Playwright. Commencer par les labels et rôles (login), puis étendre aux formulaires métier. Les tests d'accessibilité avancés (score axe) sont optionnels en formation mais recommandés pour aller plus loin.
