# 10 — Tests de validation

Module transversal : règles de saisie et rejets de données invalides.  
Application : https://exercice-qa-cda.vercel.app/

La validation s'applique à deux niveaux : contraintes HTML5 côté navigateur et contrôle API côté serveur.

---

## Champs obligatoires

### Connexion

| Champ | Attribut HTML | Règle API |
|-------|---------------|-----------|
| Email | `required`, `type="email"` | Obligatoire — 400 si absent |
| Mot de passe | `required` | Obligatoire — 400 si absent |

**Scénario VAL-001 :** soumission login sans email ni mot de passe.  
**Attendu :** pas de session ; 400 si appel API direct.

### Factures

| Champ | Obligatoire UI | Obligatoire API |
|-------|----------------|-----------------|
| Numéro | Oui | Oui |
| Client | Oui | Oui |
| Date | Oui | Oui |
| Montant | Oui | Oui |
| Statut | Non (défaut Brouillon) | Non |

**Scénario VAL-002 :** POST /invoices avec corps `{}`.  
**Attendu :** 400 « Champs obligatoires manquants ».

### Dépenses

Tous les champs du formulaire sont obligatoires (libellé, catégorie, date, montant).

**Scénario VAL-003 :** formulaire dépense incomplet.  
**Attendu :** pas de création ; 400 côté API.

### Utilisateurs

Email, mot de passe (création), nom complet, rôle : obligatoires à la création.

**Scénario VAL-004 :** création utilisateur sans mot de passe.  
**Attendu :** 400.

---

## Formats invalides

| Contexte | Saisie | Comportement attendu |
|----------|--------|---------------------|
| Email login | `pas-un-email` | Blocage HTML5 `type="email"` |
| Date facture | Format non date | Blocage `type="date"` |
| Montant | Texte non numérique | Blocage `type="number"` |

**Scénario VAL-005 :** saisir du texte dans le champ montant facture.  
**Attendu :** le navigateur empêche ou ignore la valeur invalide.

**Scénario VAL-006 :** email de connexion mal formé.  
**Attendu :** validation native avant envoi API.

---

## Valeurs limites

| Champ | Valeur limite | À observer |
|-------|---------------|------------|
| Montant facture | 0 | Accepté ou refusé — documenter |
| Montant facture | Très grand nombre | Affichage et stockage DECIMAL(12,2) |
| Montant négatif | -100 | Pas de règle explicite backend — documenter |
| Chaîne recherche | Chaîne vide | Retour à la liste complète |
| Chaîne recherche | Caractères spéciaux `%` | Comportement SQL LIKE |

**Scénario VAL-007 :** facture avec montant 0,00 EUR.  
**Assertions métier :** la valeur est enregistrée et affichée ; impact sur les totaux.

**Scénario VAL-008 :** recherche avec chaîne vide après filtre actif.  
**Attendu :** réinitialisation logique de la liste.

---

## Doublons

| Entité | Contrainte | Code API |
|--------|------------|----------|
| Numéro de facture | UNIQUE en base | 409 |
| Email utilisateur | UNIQUE implicite | Erreur base à documenter |

**Scénario VAL-009 :** créer FAC-2026-001 deux fois.  
**Attendu :** 409 ; message « Numéro de facture déjà existant » ; alert visible côté factures.

**Scénario VAL-010 :** créer deux utilisateurs avec le même email.  
**Attendu :** échec de création — noter le message exact.

---

## Valeurs nulles et vides

| Cas | Interface | API |
|-----|-----------|-----|
| Corps JSON vide | — | 400 champs manquants |
| Champ texte espaces seuls | Peut passer HTML5 | À traiter comme vide métier si observé |
| Montant `null` en JSON | — | 400 |

**Scénario VAL-011 :** POST facture avec `amount: null`.  
**Attendu :** 400.

---

## Validation par rôle (règle métier)

La validation ne porte pas seulement sur les données : une action peut être « valide » en format mais interdite par le rôle.

**Scénario VAL-012 :** corps de facture valide envoyé par un Lecteur.  
**Attendu :** 403 — pas une erreur de format mais de droits.

---

## Tableau récapitulatif

| ID | Type validation | Module | Priorité |
|----|-----------------|--------|----------|
| VAL-001 | Obligatoire | Login | P1 |
| VAL-002 | Obligatoire | Factures API | P1 |
| VAL-003 | Obligatoire | Dépenses | P1 |
| VAL-004 | Obligatoire | Utilisateurs | P2 |
| VAL-005 | Format | Montant | P2 |
| VAL-006 | Format | Email | P2 |
| VAL-007 | Limite | Montant zéro | P3 |
| VAL-008 | Limite | Recherche vide | P3 |
| VAL-009 | Doublon | Facture | P1 |
| VAL-010 | Doublon | Utilisateur | P2 |
| VAL-011 | Null | API | P2 |
| VAL-012 | Rôle | Sécurité | P1 |

---

## Risques fonctionnels

| Risque | Conséquence |
|--------|-------------|
| Validation UI contournée | Données invalides en base via API directe |
| Message d'erreur absent | Utilisateur ne corrige pas sa saisie |
| Doublon non géré | Intégrité des données compromise |
| Montants négatifs acceptés | Totaux dashboard faussés |

---

## Raisonnement du testeur

Distinguer trois familles de tests :

1. Validation présentation (HTML5) — comportement navigateur
2. Validation API (400, 409) — règles serveur
3. Validation autorisation (403) — hors périmètre de ce document mais liée

Un champ « valide » techniquement peut être « invalide » métier (doublon). Prévoir les deux niveaux de vérification.
