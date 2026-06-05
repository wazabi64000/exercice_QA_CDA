/**
 * EXEMPLE 1 — Connexion
 *
 * Ce fichier est un MODÈLE à étudier, pas à copier-coller tel quel.
 * Il montre : test(), expect(), goto(), getByRole(), getByLabel()
 *
 * Commande : npx playwright test tests-exemples/login.spec.js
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
