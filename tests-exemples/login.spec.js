/**
 * EXEMPLE 1 — Connexion
 *
 * MODÈLE à étudier — ne pas rendre tel quel comme exercice.
 * Recette : https://exercice-qa-cda.vercel.app/
 *
 * Local  : npx playwright test tests-exemples/login.spec.js
 * Vercel : BASE_URL=https://exercice-qa-cda.vercel.app npx playwright test tests-exemples/login.spec.js
 *
 * Voir documentation/Matrice_Tests.md (CT-001, CT-002) et Guide_Assertions.md
 */
import { test, expect } from "@playwright/test";

const COMPTE_ADMIN = {
  email: "admin@compta.local",
  password: "admin123",
};

test.describe("Exemple — Authentification", () => {
  test("connexion réussie avec un compte administrateur", async ({ page }) => {
    // 1. Ouvrir la page de connexion
    await page.goto("/login");

    // 2. Vérifier que la page est bien affichée
    await expect(page.getByRole("heading", { name: "ComptaManager" })).toBeVisible();

    // 3. Remplir le formulaire via les labels accessibles
    await page.getByLabel("Email").fill(COMPTE_ADMIN.email);
    await page.getByLabel("Mot de passe").fill(COMPTE_ADMIN.password);

    // 4. Soumettre le formulaire
    await page.getByRole("button", { name: "Se connecter" }).click();

    // 5. Assertions : redirection et contenu attendu
    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.getByRole("heading", { name: "Tableau de bord" })).toBeVisible();
    await expect(page.getByText("Administrateur")).toBeVisible();
  });
});
