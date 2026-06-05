# 17 — Rapport d'anomalie

Guide pour signaler un défaut de manière professionnelle.  
Application : https://exercice-qa-cda.vercel.app/

Un rapport d'anomalie (ou rapport de bug) permet à l'équipe de développement de reproduire, analyser et corriger un problème.

---

## Quand rédiger un rapport

- Un test automatisé échoue et l'application ne respecte pas le cahier de recette
- Un comportement inattendu est observé lors d'un test manuel
- Un exercice demande de documenter un défaut (BUG-PEDAGO-10)
- Une incohérence entre l'interface et l'API est confirmée

Avant de rédiger : vérifier que l'échec n'est pas dû à un test mal écrit ou à un mauvais environnement.

---

## Structure obligatoire

| Champ | Contenu |
|-------|---------|
| Identifiant | Référence unique (ex. BUG-PEDAGO-10, ANO-2026-014) |
| Titre | Résumé court et factuel |
| Application / URL | Lien vers l'environnement |
| Date | Date de détection |
| Auteur | Nom du testeur |
| Module | Auth, Factures, API, etc. |
| Sévérité | Bloquant, Majeur, Mineur, Cosmétique |
| Priorité | Haute, Moyenne, Basse |
| Statut | Ouvert, En cours, Corrigé, Rejeté |
| Description | Contexte en 2 à 4 phrases |
| Prérequis | Données, compte, état initial |
| Étapes de reproduction | Liste numérotée |
| Résultat attendu | Comportement conforme au besoin |
| Résultat observé | Comportement constaté |
| Preuves | Captures, logs, extrait API, trace Playwright |
| Impact | Conséquence métier ou technique |
| Environnement | Vercel, local, navigateur, viewport |

---

## Grille de sévérité

| Niveau | Critère | Exemple ComptaManager |
|--------|---------|----------------------|
| Bloquant | Application ou fonction inutilisable | Impossible de se connecter |
| Majeur | Fonction importante incorrecte | Compteur factures faux |
| Mineur | Gêne sans blocage | Message d'erreur imprécis |
| Cosmétique | Affichage sans impact fonctionnel | Alignement mineur |

---

## Grille de priorité

| Niveau | Critère |
|--------|---------|
| Haute | Correction avant mise en production ou avant fin de formation si bloquant |
| Moyenne | Correction planifiée |
| Basse | Amélioration ou dette technique |

La priorité peut différer de la sévérité selon le contexte projet.

---

## Informations à fournir — checklist

- [ ] Titre compréhensible sans ouvrir le rapport
- [ ] URL exacte de la page concernée
- [ ] Compte utilisé (email, rôle)
- [ ] Étapes reproductibles par un tiers
- [ ] Résultat attendu explicite (référence cahier de recette si possible)
- [ ] Résultat observé mesurable (texte, code HTTP, valeur affichée)
- [ ] Capture d'écran ou vidéo si pertinent
- [ ] Trace Playwright en cas de test automatisé en échec
- [ ] Fréquence : systématique ou intermittent
- [ ] Régression : le comportement était-il correct avant ?

---

## Exemple 1 — BUG-PEDAGO-10 (Majeur)

| Champ | Valeur |
|-------|--------|
| Identifiant | BUG-PEDAGO-10 |
| Titre | Le compteur de factures affiche 99 au lieu du nombre réel |
| URL | https://exercice-qa-cda.vercel.app/dashboard |
| Module | Tableau de bord |
| Sévérité | Majeur |
| Priorité | Haute |

**Description :** La carte « Nombre de factures » affiche une valeur fixe de 99. L'API retourne pourtant `invoice_count: 3` pour les données seed.

**Prérequis :** Comptable connecté ; base avec 3 factures seed.

**Étapes :**

1. Se connecter avec comptable@compta.local
2. Accéder au tableau de bord
3. Lire la valeur de la carte « Nombre de factures »
4. Appeler GET /dashboard/stats avec le même compte

**Résultat attendu :** L'interface affiche 3, cohérent avec l'API.

**Résultat observé :** L'interface affiche 99. L'API retourne `invoice_count: 3`.

**Preuves :** Capture du dashboard ; extrait JSON de /dashboard/stats.

**Impact :** Indicateur de pilotage incorrect ; les autres cartes sont cohérentes, ce qui augmente le risque de décision erronée.

---

## Exemple 2 — Connexion administrateur indisponible (Bloquant sur Vercel)

| Champ | Valeur |
|-------|--------|
| Identifiant | ANO-2026-ADM-01 |
| Titre | Le compte admin@compta.local est refusé sur Vercel |
| URL | https://exercice-qa-cda.vercel.app/login |
| Module | Authentification |
| Sévérité | Bloquant (pour les tests admin) |
| Priorité | Haute |

**Description :** Sur l'environnement Vercel, la connexion avec admin@compta.local / admin123 retourne une erreur. Les comptes comptable et lecteur fonctionnent.

**Prérequis :** Aucune session active.

**Étapes :**

1. Ouvrir la page de connexion
2. Saisir admin@compta.local / admin123
3. Soumettre le formulaire
4. Appeler POST /auth/login avec les mêmes identifiants

**Résultat attendu :** Connexion réussie, accès au menu Utilisateurs.

**Résultat observé :** Message « Identifiants invalides » ; API 401.

**Impact :** Impossible de tester la gestion des utilisateurs sur Vercel sans correction des données ou du hash mot de passe.

---

## Exemple 3 — Erreur API non affichée sur Dépenses (Mineur)

| Champ | Valeur |
|-------|--------|
| Identifiant | ANO-2026-DEP-UI |
| Titre | Aucun message d'erreur affiché en cas d'échec API sur la page Dépenses |
| Module | Dépenses |
| Sévérité | Mineur |
| Priorité | Moyenne |

**Description :** La page Factures affiche une alerte en cas d'erreur. La page Dépenses ne possède pas de zone d'erreur équivalente.

**Résultat attendu :** L'utilisateur est informé lorsqu'une opération échoue.

**Résultat observé :** Échec silencieux côté interface ; l'erreur n'est visible que via les outils réseau.

**Impact :** Mauvaise expérience utilisateur ; le testeur peut croire que l'action a réussi.

---

## Exemple 4 — Doublon de numéro de facture (Majeur)

| Champ | Valeur |
|-------|--------|
| Identifiant | ANO-2026-FAC-DUP |
| Titre | Message d'erreur peu visible lors d'un numéro de facture en doublon |
| Module | Factures |
| Sévérité | Majeur |
| Priorité | Moyenne |

**Étapes :**

1. Se connecter en comptable
2. Créer une facture avec le numéro FAC-2026-001

**Résultat attendu :** Message clair ; pas de doublon en base (API 409).

**Résultat observé :** API retourne 409 ; alert affichée sans `data-testid`, difficile à cibler en automatisation.

**Impact :** Recette automatisée plus fragile ; utilisateur peut ne pas voir le message selon le timing.

---

## Exemple 5 — Déconnexion et token JWT (Mineur — documentation)

| Champ | Valeur |
|-------|--------|
| Identifiant | ANO-2026-SEC-TOKEN |
| Titre | Le token JWT reste valide après déconnexion UI |
| Module | Sécurité |
| Sévérité | Mineur |
| Priorité | Basse |

**Description :** La déconnexion supprime le token du localStorage mais ne révoque pas le jeton côté serveur.

**Étapes :**

1. Se connecter et noter le token via les outils développeur
2. Se déconnecter via l'interface
3. Réutiliser le token dans une requête API

**Résultat attendu (selon besoin sécurité strict) :** Token invalidé, API 401.

**Résultat observé :** Token encore accepté jusqu'à expiration naturelle.

**Impact :** Risque sur poste partagé si le token a été copié — à évaluer selon le niveau de menace cible.

---

## Lien avec les tests Playwright

| Situation | Action |
|-----------|--------|
| Test rouge, application en tort | Rédiger rapport + conserver trace et capture |
| Test rouge, test en tort | Corriger le test, ne pas ouvrir d'anomalie |
| Test vert sur bug connu | Le test est incorrect (assertion trop faible) |
| Test rouge sur BUG-PEDAGO-10 | Rapport + test qui documente le défaut |

Un test qui échoue **correctement** sur un bug volontaire est une preuve d'anomalie, pas un échec de recette.

---

## Modèle vierge

```
Identifiant     :
Titre           :
URL             :
Date            :
Auteur          :
Module          :
Sévérité        :
Priorité        :
Statut          : Ouvert

Description     :


Prérequis       :


Étapes de reproduction :
1.
2.
3.

Résultat attendu :


Résultat observé :


Preuves         :


Impact          :


Environnement   :
```

---

## Raisonnement du testeur

Un bon rapport est reproductible par une personne qui n'a pas assisté à la découverte. Éviter les formulations vagues (« ça ne marche pas »). Quantifier quand c'est possible (99 au lieu de 3, code HTTP 403). Référencer le document de recette ou l'ID de la matrice (MT-xxx) pour la traçabilité.
