import { expect, test } from "@playwright/test"

test.describe("Framed", () => {
  test("renders page content", async ({ page }) => {
    await page.goto("/framed/2026")
    await expect(page.locator("h1").first()).toContainText("Framed")
    await expect(page).toHaveTitle("Your 2026, Framed | Artsy")
  })
})
