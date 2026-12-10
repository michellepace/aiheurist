import { expect, test } from "@playwright/test";

test("homepage loads", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBe(true);
  await expect(page).toHaveURL("/"); // not redirected to Vercel's login
  await expect(page.locator("body")).toBeVisible();
});
