/**
 * EXEMPLE 2 — Tableau de bord
 *
 * Ce fichier est un MODÈLE à étudier.
 * Il montre : navigation, vérification de contenu, assertions de visibilité
 *
 * Commande : npx playwright test tests-exemples/dashboard.spec.js
 */
import { test, expect } from "@playwright/test";

async function seConnecter(page) {
  await page.goto("/login");
  await page.getByLabel("Email").fill("comptable@compta.local");
  await page.getByLabel("Mot de passe").fill("comptable123");
  await page.getByRole("button", { name: "Se connecter" }).click();
  await expect(page).toHaveURL(/\/dashboard$/);
}

test.describe("Exemple — Tableau de bord", () => {
  test.beforeEach(async ({ page }) => {
    await seConnecter(page);
  });

  test("affiche les statistiques principales", async ({ page }) => {
    // Navigation explicite vers le tableau de bord
    await page.getByRole("link", { name: "Tableau de bord" }).click();
    await expect(page.getByRole("heading", { name: "Tableau de bord" })).toBeVisible();

    // Vérification de visibilité des indicateurs clés
    await expect(page.getByText("Nombre de factures")).toBeVisible();
    await expect(page.getByText("Total facturé")).toBeVisible();
    await expect(page.getByText("Total dépenses")).toBeVisible();
    await expect(page.getByText("Bénéfice")).toBeVisible();
  });

  test("navigation vers la page Factures", async ({ page }) => {
    await page.getByRole("link", { name: "Factures" }).click();
    await expect(page).toHaveURL(/\/invoices$/);
    await expect(page.getByRole("heading", { name: "Factures" })).toBeVisible();
  });
});
