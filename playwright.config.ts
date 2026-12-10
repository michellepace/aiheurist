import { defineConfig, devices } from "@playwright/test";

// BASE_URL is set in CI to the Vercel deployment under test
const LOCAL_URL = "http://localhost:3100";
const baseURL = process.env.BASE_URL ?? LOCAL_URL;
const bypassSecret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;

export default defineConfig({
  testDir: "./tests-e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [["html", { open: "never" }], ["github"]]
    : [["html", { open: "never" }], ["list"]],
  use: {
    baseURL,
    trace: "on-first-retry",
    // Vercel Deployment Protection guards Preview URLs; secret is CI-only
    ...(bypassSecret && {
      extraHTTPHeaders: {
        "x-vercel-protection-bypass": bypassSecret,
        "x-vercel-set-bypass-cookie": "true",
      },
    }),
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["iPhone 11"] } }, // Safari (WebKit)
  ],
  // Local runs: a production build, as Vercel serves, on port 3100 so it
  // doesn't clash with `next dev` on 3000
  webServer: process.env.BASE_URL
    ? undefined
    : {
        command: "npm run build && npm start -- --port 3100",
        url: LOCAL_URL,
        timeout: 120_000, // includes the build
      },
});
