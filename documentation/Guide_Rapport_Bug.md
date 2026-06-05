# Guide rapport de bug — ComptaManager

Un rapport de bug permet à un développeur de **reproduire**, **comprendre** et **corriger** un défaut sans vous poser dix questions.

---

## 1. Quand rédiger un rapport ?

- Un test Playwright échoue et vous avez confirmé que l'application est en tort (pas le test)
- Un comportement diffère du `Cahier_Recette.md`
- Un exercice demande explicitement de documenter un bug (ex. BUG-PEDAGO-10)

---

## 2. Modèle de rapport

### En-tête

| Champ | Exemple |
|-------|---------|
| **ID** | BUG-PEDAGO-10 |
| **Titre** | Le compteur de factures affiche toujours 99 |
| **Application** | https://exercice-qa-cda.vercel.app/ |
| **Date** | 05/06/2026 |
| **Auteur** | Prénom Nom |
| **Sévérité** | Majeur |
| **Priorité** | Haute |
| **Statut** | Ouvert |

### Description

Résumé en 2-3 phrases compréhensibles par un non-technique.

*Exemple :* Sur le tableau de bord, la carte « Nombre de factures » affiche systématiquement 99, alors que la base ne contient que 3 factures. Les autres indicateurs sont corrects.

### Contexte métier

Pourquoi c'est important : un manager prendrait une mauvaise décision sur la base d'un chiffre faux.

### Environnement

- URL : https://exercice-qa-cda.vercel.app/dashboard
- Navigateur : Chromium (Playwright)
- Compte : comptable@compta.local
- API stats : `invoice_count: 3` (valeur correcte côté serveur)

### Prérequis

1. Compte comptable valide
2. Base initialisée avec 3 factures seed

### Étapes de reproduction

1. Ouvrir https://exercice-qa-cda.vercel.app/login
2. Se connecter avec comptable@compta.local / comptable123
3. Arriver sur le tableau de bord
4. Observer la carte « Nombre de factures »

### Résultat observé

La valeur affichée est **99** (`data-testid="stat-invoice-count"`).

### Résultat attendu

La valeur doit être **3** (cohérente avec GET `/dashboard/stats` → `invoice_count: 3`).

### Preuves

- Capture d'écran du dashboard (joindre ou décrire)
- Extrait réponse API stats
- Trace Playwright si test automatisé en échec (`test-results/`)

### Impact

- Utilisateurs trompés sur le volume d'activité
- Indicateur de pilotage non fiable
- Les autres KPI restent corrects → incohérence interne

### Piste technique (optionnel)

Le front n'utilise pas `stats.invoice_count` : valeur codée en dur dans `DashboardPage.jsx` (commentaire BUG-PEDAGO-10). *Ne pas inclure si vous n'êtes pas sûr — la reproduction suffit.*

### Suggestions de test

Un test Playwright devrait vérifier que `stat-invoice-count` contient « 3 ». Tant que le bug existe, **ce test échoue** — c'est le comportement attendu du test.

---

## 3. Grille de sévérité

| Niveau | Critère | Exemple |
|--------|---------|---------|
| **Bloquant** | Application inutilisable | Impossible de se connecter |
| **Majeur** | Fonction clé incorrecte | Compteur faux, création facture impossible |
| **Mineur** | Gêne sans blocage | Faute d'orthographe, alignement |
| **Cosmétique** | Visuel uniquement | Couleur de badge |

---

## 4. Bonnes pratiques

- **Un bug = un rapport** (pas tout mélanger)
- **Reproductible** : quelqu'un d'autre suit les étapes et voit le même résultat
- **Factuel** : pas « ça marche pas », mais « affiche 99 au lieu de 3 »
- **Séparer** bug applicatif vs test mal écrit
- **Joindre** capture, URL exacte, compte utilisé

---

## 5. Exemple minimal (connexion)

| Champ | Contenu |
|-------|---------|
| Titre | Message d'erreur absent après login invalide |
| Étapes | Login avec mauvais mot de passe |
| Attendu | Message « Identifiants invalides » visible |
| Observé | Pas de message, page inchangée |
| Sévérité | Majeur |

---

## 6. Livrable formation

Pour l'exercice 10, remettez :

1. Un test Playwright qui **échoue** (preuve automatisée)
2. Un rapport de bug suivant ce modèle
3. (Optionnel) Capture ou vidéo Playwright `retain-on-failure`
