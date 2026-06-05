# Guide API — ComptaManager

**Base URL recette :** `https://exercice-qa-cda.vercel.app/_/backend/api`  
**Base URL locale :** `http://localhost:3001/api`

**Authentification :** en-tête `Authorization: Bearer <token>` (obtenu via POST `/auth/login`).

---

## 1. Codes HTTP — Référence pédagogique

| Code | Signification | Cas d'utilisation ComptaManager | Exemple métier |
|------|---------------|--------------------------------|----------------|
| **200** | OK — requête réussie | Lecture liste, mise à jour, déconnexion | « Donnez-moi toutes les factures » → liste retournée |
| **201** | Created — ressource créée | POST facture, dépense, utilisateur | Nouvelle facture FAC-2026-010 enregistrée |
| **204** | No Content — succès sans corps | *(non utilisé actuellement dans ComptaManager)* | Suppression sans JSON de retour (pattern courant ailleurs) |
| **400** | Bad Request — données invalides | Champs manquants, suppression de son propre compte | Oublier le montant d'une facture |
| **401** | Unauthorized — non authentifié | Token absent, expiré ou invalide | Session expirée après 8 h |
| **403** | Forbidden — authentifié mais non autorisé | Lecteur qui tente de créer une facture | Consultant en lecture seule qui modifie |
| **404** | Not Found — ressource inexistante | Facture id=9999, utilisateur inconnu | Modifier une facture déjà supprimée |
| **409** | Conflict — conflit métier | Numéro de facture déjà existant | Deux factures FAC-2026-001 |
| **422** | Unprocessable Entity — sémantique invalide | *(non utilisé — ComptaManager utilise 400)* | Format email invalide (pattern REST courant) |
| **500** | Internal Server Error — erreur serveur | Panne base de données, exception non gérée | MySQL inaccessible sur Vercel |

---

## 2. Endpoints détaillés

### 2.1 Santé

#### GET `/health`

| Élément | Détail |
|---------|--------|
| Auth | Non |
| Paramètres | Aucun |
| Corps | Aucun |
| Réponse 200 | `{ "status": "ok", "app": "ComptaManager" }` |

**Test validé sur Vercel :** ✅ 200

---

### 2.2 Authentification — `/auth`

#### POST `/auth/login`

| Élément | Détail |
|---------|--------|
| Auth | Non |
| Corps | `{ "email": string, "password": string }` |
| Header optionnel | `x-test-short-session: true` → JWT 3 secondes (tests session) |

| Réponse | Code | Corps |
|---------|------|-------|
| Succès | 200 | `{ token, user: { id, email, fullName, role } }` |
| Champs vides | 400 | `{ "error": "Email et mot de passe requis" }` |
| Mauvais identifiants | 401 | `{ "error": "Identifiants invalides" }` |

**Tests Vercel :**
- ✅ 400 champs vides
- ✅ 401 mauvais identifiants
- ✅ 200 comptable@compta.local / comptable123
- ✅ 200 lecteur@compta.local / lecteur123
- ⚠️ 401 admin@compta.local / admin123 (données à corriger)

#### GET `/auth/me`

| Élément | Détail |
|---------|--------|
| Auth | Oui |
| Réponse 200 | `{ id, email, fullName, role }` |
| Sans token | 401 `{ "error": "Authentification requise" }` |
| Token invalide | 401 `{ "error": "Session invalide ou expirée" }` |
| Utilisateur supprimé | 401 `{ "error": "Utilisateur introuvable" }` |

#### POST `/auth/logout`

| Élément | Détail |
|---------|--------|
| Auth | Oui |
| Réponse 200 | `{ "message": "Déconnexion réussie" }` |

*Note : l'interface web ne appelle pas cet endpoint ; déconnexion = suppression du token local.*

---

### 2.3 Tableau de bord — `/dashboard`

#### GET `/dashboard/stats`

| Élément | Détail |
|---------|--------|
| Auth | Oui — tout rôle |
| Réponse 200 | `{ invoice_count, total_invoiced, total_expenses, profit }` |

**Valeurs seed (Vercel, juin 2026) :**
```json
{
  "invoice_count": 3,
  "total_invoiced": 4600.5,
  "total_expenses": 255.49,
  "profit": 4345.01
}
```

#### GET `/dashboard/reports`

| Élément | Détail |
|---------|--------|
| Auth | Oui — tout rôle |
| Réponse 200 | `{ invoices: [{status, count, total}], expenses: [{category, count, total}] }` |

---

### 2.4 Factures — `/invoices`

#### GET `/invoices`

| Élément | Détail |
|---------|--------|
| Auth | Oui — lecture tous rôles |
| Query | `search` (numéro ou client), `status` (Brouillon, Payée, En attente) |
| Réponse 200 | Tableau de factures |

**Exemples :**
- `?search=Beta` → FAC-2026-002 uniquement
- `?status=Payée` → FAC-2026-001 uniquement

#### GET `/invoices/:id`

| Réponse | Code |
|---------|------|
| Facture trouvée | 200 + objet |
| Introuvable | 404 `{ "error": "Facture introuvable" }` |

#### POST `/invoices`

| Élément | Détail |
|---------|--------|
| Rôles écriture | Administrateur, Comptable |
| Corps | `{ invoice_number, client_name, invoice_date, amount, status? }` |

| Réponse | Code |
|---------|------|
| Créée | 201 + objet |
| Champs manquants | 400 `{ "error": "Champs obligatoires manquants" }` |
| Lecteur | 403 `{ "error": "Modification non autorisée pour votre rôle" }` |
| Numéro doublon | 409 `{ "error": "Numéro de facture déjà existant" }` |

**Test Vercel :** ✅ 403 lecteur, ✅ 400 champs manquants

#### PUT `/invoices/:id` — DELETE `/invoices/:id`

Mêmes règles d'autorisation. DELETE → 200 `{ "message": "Facture supprimée" }` ou 404.

---

### 2.5 Dépenses — `/expenses`

#### GET `/expenses`

Auth requise. Réponse 200 : tableau ordonné par date décroissante.

#### POST `/expenses`

| Corps | `{ label, category, expense_date, amount }` |
| 201 | Objet créé |
| 400 | Champs manquants |
| 403 | Lecteur |

**Test Vercel :** ✅ 201 création comptable

#### PUT / DELETE `/expenses/:id`

403 lecteur, 404 si id inconnu, 200 si succès.

---

### 2.6 Utilisateurs — `/users`

**Toutes les routes :** Auth + rôle **Administrateur** uniquement.

#### GET `/users`

200 : liste `[{ id, email, full_name, role, created_at }]`

#### POST `/users`

| Corps | `{ email, password, full_name, role }` |
| 201 | Utilisateur créé |
| 400 | Champs manquants ou rôle invalide |
| 403 | Non admin (ex. lecteur) — **Test Vercel : ✅** |

#### PUT `/users/:id`

Mot de passe optionnel en modification.

#### DELETE `/users/:id`

400 si suppression de son propre compte : `{ "error": "Impossible de supprimer votre propre compte" }`

---

## 3. Matrice rôle × endpoint (écriture)

| Endpoint | Admin | Comptable | Lecteur |
|----------|-------|-----------|---------|
| GET * (lecture) | ✅ | ✅ | ✅ |
| POST/PUT/DELETE invoices | ✅ | ✅ | ❌ 403 |
| POST/PUT/DELETE expenses | ✅ | ✅ | ❌ 403 |
| Tout /users | ✅ | ❌ 403 | ❌ 403 |

---

## 4. Comment tester l'API (sans Playwright complet)

### Avec curl

```bash
API="https://exercice-qa-cda.vercel.app/_/backend/api"
curl -sS "$API/health"
curl -sS -X POST "$API/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email":"comptable@compta.local","password":"comptable123"}'
```

### Avec Playwright (indication pour l'apprenant)

Utiliser `request.newContext()` ou `page.request` pour appeler l'API — **l'apprenant écrit lui-même le test**, en s'inspirant de la matrice CT-038 à CT-044.

### Points de vigilance

- Préfixe Vercel : `/_/backend/api` (pas `/api` seul)
- Token à passer dans chaque requête protégée
- Ne pas confondre erreur 401 (pas connecté) et 403 (pas le droit)
