# 12 — Tests responsive

Module : affichage sur différentes tailles d'écran.  
Application : https://exercice-qa-cda.vercel.app/

Playwright permet de modifier le viewport via la configuration ou `page.setViewportSize()`.

Configuration par défaut du projet : 1280 x 720 (desktop).

---

## Viewports de référence

| Profil | Largeur x Hauteur | Usage |
|--------|-------------------|-------|
| Desktop | 1280 x 720 | Poste de travail standard |
| Tablette | 768 x 1024 | iPad portrait |
| Mobile | 375 x 667 | Smartphone |

L'apprenant adapte ces valeurs dans ses scripts sans que ce document fournisse le code complet.

---

## Éléments communs à vérifier

| Élément | Attendu tous viewports |
|---------|------------------------|
| Barre de navigation | Accessible (menu ou repli Bootstrap) |
| Formulaire login | Champs utilisables |
| Tableaux factures / dépenses | Contenu lisible ou scroll horizontal |
| Boutons d'action | Cliquables, non superposés |
| Bandeau lecture seule | Texte non tronqué de façon critique |
| Cartes dashboard | Disposition en grille adaptative |

---

## Desktop (1280 x 720)

### Scénario RES-DESK-001 — Layout tableau de bord

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier l'affichage 4 colonnes des cartes stats |
| **Prérequis** | Comptable connecté |

**Assertions métier :**

- Les 4 indicateurs sont visibles sans scroll horizontal
- La barre de navigation affiche tous les liens sur une ligne

---

### Scénario RES-DESK-002 — Tableau factures

**Assertions métier :**

- Toutes les colonnes du tableau sont visibles ou accessibles
- Formulaire et tableau coexistent sans chevauchement

---

## Tablette (768 x 1024)

### Scénario RES-TAB-001 — Navigation

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier l'usage de la navbar Bootstrap |

**Étapes :**

1. Définir le viewport tablette
2. Se connecter
3. Accéder aux pages principales

**Assertions métier :**

- Les liens de navigation restent atteignables (menu burger si replié)
- Aucun lien principal n'est inaccessible

**Élément à inspecter :** bouton `navbar-toggler` si la navbar se replie.

---

### Scénario RES-TAB-002 — Formulaire factures

**Assertions métier :**

- Les champs du formulaire restent saisissables
- Le bouton submit reste visible après saisie

---

## Mobile (375 x 667)

### Scénario RES-MOB-001 — Connexion

| Élément | Détail |
|---------|--------|
| **Objectif** | Parcours complet sur petit écran |

**Assertions métier :**

- `login-title`, champs et bouton visibles
- Pas de débordement horizontal sur la carte de connexion (largeur ~420px)

---

### Scénario RES-MOB-002 — Tableaux larges

| Élément | Détail |
|---------|--------|
| **Objectif** | Vérifier la consultation des listes |

**Assertions métier :**

- Le tableau est scrollable horizontalement ou les colonnes se réorganisent
- Les données seed restent lisibles

**Risque :** colonnes tronquées sans scroll — expérience dégradée.

---

### Scénario RES-MOB-003 — Dashboard

**Assertions métier :**

- Les cartes statistiques s'empilent verticalement (grille Bootstrap `col-md-3`)
- Chaque valeur reste lisible

---

## Checklist responsive

| Page | Desktop | Tablette | Mobile |
|------|---------|----------|--------|
| /login | | | |
| /dashboard | | | |
| /invoices | | | |
| /expenses | | | |
| /reports | | | |
| /users | | | |

Cocher après vérification manuelle ou automatisée.

---

## Risques fonctionnels

| Risque | Impact |
|--------|--------|
| Bouton hors écran | Action impossible sur mobile |
| Tableau non scrollable | Données inaccessibles |
| Menu burger cassé | Navigation bloquée |
| Texte tronqué | Information perdue |

---

## Raisonnement du testeur

Les tests responsive valident l'ergonomie, pas la logique métier. Procéder ainsi :

1. Exécuter un scénario nominal en desktop (connexion + une page métier)
2. Rejouer le même scénario aux deux autres viewports
3. Noter les écarts visuels dans un rapport d'anomalie si bloquant

Playwright : configurer `viewport` dans `playwright.config.js` ou par test. Consulter la documentation Playwright pour `setViewportSize`.
