# Documentation de recette — ComptaManager

Application de recette : **[https://exercice-qa-cda.vercel.app/](https://exercice-qa-cda.vercel.app/)**

API : `https://exercice-qa-cda.vercel.app/_/backend/api`

Cette documentation est destinée aux **apprenants testeurs débutants**. Elle ne contient **aucun script Playwright complet** : elle décrit quoi tester, pourquoi, et ce qu'il faut vérifier.

## Livrables

| Fichier Markdown | Fichier Word | Contenu |
|------------------|--------------|---------|
| [Cahier_Recette.md](./Cahier_Recette.md) | Cahier_Recette.docx | Spécification fonctionnelle par fonctionnalité |
| [Matrice_Tests.md](./Matrice_Tests.md) | Matrice_Tests.docx | 40 scénarios de test (30 à 50) |
| [Guide_Assertions.md](./Guide_Assertions.md) | Guide_Assertions.docx | Guide pédagogique des assertions |
| [Guide_API.md](./Guide_API.md) | Guide_API.docx | Endpoints, codes HTTP, exemples métier |
| [Guide_Testeur_Debutant.md](./Guide_Testeur_Debutant.md) | Guide_Testeur_Debutant.docx | Méthode pour préparer ses tests |
| [Guide_Rapport_Bug.md](./Guide_Rapport_Bug.md) | Guide_Rapport_Bug.docx | Rédiger un rapport de bug |
| [Checklist_Recette.md](./Checklist_Recette.md) | Checklist_Recette.docx | Liste de contrôle avant livraison |

## Comptes de démo (recette Vercel)

| Rôle | Email | Mot de passe | Statut recette |
|------|-------|--------------|----------------|
| Comptable | comptable@compta.local | comptable123 | ✅ Validé |
| Lecteur | lecteur@compta.local | lecteur123 | ✅ Validé |
| Administrateur | admin@compta.local | admin123 | ⚠️ Connexion refusée (401) sur Vercel — à corriger côté données |

Pour les exercices nécessitant un **Administrateur**, tester d'abord la connexion sur l'environnement cible. En local (`npm run dev`), les trois comptes fonctionnent.

## Données de référence (après migration)

**3 factures :** FAC-2026-001 (Client Alpha, 1500 €, Payée), FAC-2026-002 (Client Beta, 2300,50 €, En attente), FAC-2026-003 (Client Gamma, 800 €, Brouillon).

**Statistiques API correctes :** 3 factures, total facturé 4 600,50 €, dépenses 255,49 €, bénéfice 4 345,01 €.

**Bug volontaire BUG-PEDAGO-10 :** l'interface affiche **99** factures au lieu de **3** sur le tableau de bord.
