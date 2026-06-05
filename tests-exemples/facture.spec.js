/**
 * EXEMPLE 3 — Création de facture
 *
 * MODÈLE à étudier — recette : https://exercice-qa-cda.vercel.app/
 * Voir documentation/Matrice_Tests.md (CT-023) et Cahier_Recette.md §6.
 */
import { test, expect } from "@playwright/test";

test.describe("Exemple — Factures", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("comptable@compta.local");
    await page.getByLabel("Mot de passe").fill("comptable123");
    await page.getByRole("button", { name: "Se connecter" }).click();
    await page.getByRole("link", { name: "Factures" }).click();
  });

  test("création d'une facture via le formulaire", async ({ page }) => {
    const numeroUnique = `FAC-EX-${Date.now()}`;
    const formulaire = page.getByTestId("invoice-form");

    // Remplissage des champs — cibler le formulaire évite les ambiguïtés
    await formulaire.getByTestId("invoice-number").fill(numeroUnique);
    await formulaire.getByTestId("invoice-client").fill("Client Exemple QA");
    await formulaire.getByTestId("invoice-date").fill("2026-06-15");
    await formulaire.getByTestId("invoice-amount").fill("1250");
    await formulaire.getByTestId("invoice-status").selectOption("En attente");

    // Soumission
    await page.getByRole("button", { name: "Ajouter" }).click();

    // Validation : la facture apparaît dans le tableau (ligne identifiée par son numéro)
    const ligne = page.locator("tr", { hasText: numeroUnique });
    await expect(ligne).toBeVisible();
    await expect(ligne).toContainText("Client Exemple QA");
    await expect(ligne).toContainText("En attente");
  });
});
