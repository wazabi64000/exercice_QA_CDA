// @ts-check
import { defineConfig } from "@playwright/test";

// Local : http://localhost:5180 | Recette Vercel : https://exercice-qa-cda.vercel.app
const BASE_URL = process.env.BASE_URL || "http://localhost:5180";
const HEADLESS = process.env.HEADLESS !== "false";

export default defineConfig({
  testDir: "./tests-exemples",
  timeout: 60_000,
  workers: 1,
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,

  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    baseURL: BASE_URL,
    headless: HEADLESS,
    slowMo: Number(process.env.SLOW_MO || 0),
    viewport: { width: 1280, height: 720 },
    video: "retain-on-failure",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
  },

  webServer:
    BASE_URL.includes("vercel.app")
      ? undefined
      : [
          {
            command: "npm run dev --prefix backend",
            url: "http://localhost:3001/api/health",
            reuseExistingServer: !process.env.CI,
            timeout: 120_000,
          },
          {
            command: "npm run dev --prefix frontend",
            url: "http://localhost:5180",
            reuseExistingServer: !process.env.CI,
            timeout: 120_000,
          },
        ],
});
