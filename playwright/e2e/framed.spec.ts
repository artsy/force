import { expect, test } from "@playwright/test"

test.describe("Framed", () => {
  test("renders page content", async ({ page }) => {
    await page.goto("/framed/2026")

    await expect(page).toHaveTitle("Your 2026, Framed | Artsy")
    await expect(page.locator("h1").first()).toContainText("Framed")
    await expect(
      page.getByRole("heading", { name: "Your 2026 Gallery Wall" })
    ).toBeVisible()
  })
})
