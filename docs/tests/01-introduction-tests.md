# 01 — Introduction aux tests

Ce document pose les bases pour un apprenant qui découvre les tests logiciels et Playwright.

**Application de référence :** https://exercice-qa-cda.vercel.app/

---

## Pourquoi tester une application

Une application livrée sans vérification repose sur l'hypothèse que tout fonctionne. En pratique, une modification de code, une évolution de données ou un changement d'environnement peut provoquer des régressions.

Les tests permettent de :

- Vérifier que le comportement observé correspond au besoin métier
- Détecter les régressions avant la mise en production
- Documenter le fonctionnement attendu par des exemples exécutables
- Réduire le coût de correction en identifiant les défauts tôt

Dans le cadre de ComptaManager, une erreur sur les droits d'accès ou sur un montant du tableau de bord peut avoir un impact métier direct.

---

## Test manuel et test automatisé

| Critère | Test manuel | Test automatisé |
|---------|-------------|-----------------|
| Exécution | Humain clique et observe | Script exécuté par un outil |
| Vitesse | Lent sur de gros volumes | Rapide et répétable |
| Coût initial | Faible | Plus élevé (écriture du script) |
| Fiabilité | Subjectif, fatigable | Reproductible si bien conçu |
| Usage typique | Exploration, recette ponctuelle | Non-régression, CI/CD |

Les deux approches sont complémentaires. L'exploration manuelle précède souvent l'automatisation : on comprend d'abord le comportement, puis on le formalise.

---

## Objectifs de Playwright

Playwright est un framework de test de bout en bout (end-to-end). Il pilote un navigateur réel (Chromium, Firefox, WebKit) pour simuler les actions d'un utilisateur.

Objectifs principaux :

- Ouvrir des pages web et interagir avec l'interface (clic, saisie, navigation)
- Vérifier l'état de l'application via des assertions
- Produire des preuves en cas d'échec (capture, vidéo, trace)
- Exécuter des requêtes HTTP pour tester l'API en complément de l'interface

Playwright ne remplace pas les tests unitaires backend. Il valide le système tel qu'un utilisateur le perçoit.

---

## Cycle de vie d'un test

Un test automatisé suit généralement cette séquence :

1. **Préparation** — initialiser le contexte (navigateur, données, connexion)
2. **Action** — reproduire le parcours utilisateur
3. **Vérification** — comparer le résultat au comportement attendu
4. **Nettoyage** — optionnel ; remettre l'environnement dans un état stable

En Playwright, cette logique se traduit par :

- `test.beforeEach` pour la préparation commune (ex. connexion)
- Instructions `page.goto`, `click`, `fill` pour les actions
- `expect(...)` pour les vérifications

Un test qui échoue indique soit un défaut applicatif, soit un test mal conçu. Le testeur doit analyser la cause avant de conclure.

---

## Notion d'assertion

Une assertion est une vérification explicite : « ce que j'observe doit correspondre à ce que j'attends ».

Exemples métier sur ComptaManager :

- Après une connexion valide, le tableau de bord est affiché
- Après une connexion invalide, un message d'erreur est visible
- Un lecteur ne voit pas le formulaire de création de facture

Sans assertion, le script exécute des actions mais ne valide rien : ce n'est pas un test, c'est une simple démonstration.

---

## Notion de scénario de test

Un scénario décrit une situation utilisateur complète, du début à la fin.

Structure recommandée :

| Élément | Description |
|---------|-------------|
| Identifiant | Référence unique (ex. AUTH-001) |
| Objectif | Ce que le scénario démontre |
| Prérequis | État initial requis |
| Étapes | Actions ordonnées |
| Résultat attendu | Comportement final |
| Assertions métier | Vérifications à traduire en `expect` |

Un scénario correspond souvent à un `test(...)` dans Playwright, regroupé dans un `test.describe` par module.

---

## Cas nominaux

Un cas nominal (happy path) décrit le déroulement normal lorsque l'utilisateur respecte les règles et que les données sont valides.

Exemples ComptaManager :

- Connexion avec identifiants corrects
- Création d'une facture avec tous les champs remplis
- Consultation du tableau de bord par un comptable

Les cas nominaux constituent le socle de la recette : si ils échouent, l'application n'est pas utilisable dans les conditions standard.

---

## Cas d'erreur

Un cas d'erreur vérifie le comportement face à une entrée invalide, une action interdite ou une condition d'échec.

Exemples ComptaManager :

- Connexion avec mot de passe incorrect
- Création d'une facture avec un numéro déjà existant
- Tentative de création de facture par un lecteur (interdit)

Les cas d'erreur sont aussi importants que les cas nominaux : ils garantissent que l'application refuse correctement les actions non autorisées et informe l'utilisateur si nécessaire.

---

## Progression pédagogique

| Étape | Document | Thème |
|-------|----------|-------|
| 1 | Ce document | Concepts généraux |
| 2 | 02-analyse-application.md | Comprendre le produit |
| 3 | 03 à 08 | Tests par domaine fonctionnel |
| 4 | 09 à 11 | API, validation, sécurité |
| 5 | 12 à 13 | Responsive et accessibilité |
| 6 | 14 à 15 | Assertions et méthodologie |
| 7 | 16 à 17 | Matrice et rapport d'anomalie |

Les modèles dans `tests-exemples/` illustrent la syntaxe Playwright. Les scripts complets de recette sont à rédiger par l'apprenant dans un dossier `tests/`.

---

## Risques si les tests sont absents

| Risque | Conséquence métier |
|--------|-------------------|
| Régression non détectée | Fonctionnalité cassée en production |
| Droits mal appliqués | Accès ou modification non autorisés |
| Données incorrectes affichées | Décisions basées sur de mauvais chiffres |
| Parcours bloquant non identifié | Utilisateurs incapables de travailler |

La documentation suivante détaille, module par module, ce qu'il faut vérifier sans fournir les solutions Playwright terminées.
