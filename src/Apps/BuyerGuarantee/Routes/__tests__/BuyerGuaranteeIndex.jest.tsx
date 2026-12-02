import { BuyerGuaranteeIndex } from "Apps/BuyerGuarantee/Routes/BuyerGuaranteeIndex"
import { MockBoot } from "DevTools/MockBoot"
import { Theme } from "@artsy/palette"
import { render, screen } from "@testing-library/react"

jest.mock("Utils/Hooks/useMatchMedia", () => ({
  __internal__useMatchMedia: () => false,
}))

const renderWithTheme = (theme: "light" | "dark") => {
  return render(
    <MockBoot>
      <Theme theme={theme}>
        <BuyerGuaranteeIndex />
      </Theme>
    </MockBoot>,
  )
}

describe("BuyerGuaranteeIndex", () => {
  it("renders correctly", () => {
    const { container } = renderWithTheme("light")

    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument()
    expect(container.firstChild).not.toBeNull()
  })

  describe("in the light theme", () => {
    it("shows the header title in white", () => {
      renderWithTheme("light")

      expect(screen.getByRole("heading", { level: 1 })).toHaveStyle({
        color: "white",
      })
    })

    it("doesn't invert the Powered by Stripe badge", () => {
      renderWithTheme("light")

      expect(screen.getByAltText("Powered by Stripe")).not.toHaveStyle({
        filter: "invert(1)",
      })
    })
  })

  describe("in the dark theme", () => {
    it("keeps the header title white", () => {
      renderWithTheme("dark")

      expect(screen.getByRole("heading", { level: 1 })).toHaveStyle({
        color: "white",
      })
    })

    it("inverts the Powered by Stripe badge so it stays legible", () => {
      renderWithTheme("dark")

      expect(screen.getByAltText("Powered by Stripe")).toHaveStyle({
        filter: "invert(1)",
      })
    })
  })
})
