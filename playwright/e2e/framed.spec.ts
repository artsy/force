import { expect, test } from "@playwright/test"

test.describe("/framed/2026", () => {
  test.describe("unauthenticated", () => {
    test("redirects to the login page", async ({ page }) => {
      await page.goto("/framed/2026")

      await expect(page.getByText("Sign up or log in")).toBeVisible()
    })

    test("redirects the stories to the login page too", async ({ page }) => {
      await page.goto("/framed/2026/stories")

      await expect(page.getByText("Sign up or log in")).toBeVisible()
    })
  })
})
