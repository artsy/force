import { render, screen } from "@testing-library/react"
import { MockBoot } from "DevTools/MockBoot"
import { HomeHeroUnitFramed } from "Apps/Home/Components/HomeHeroUnits/HomeHeroUnitFramed"

jest.mock("react-tracking", () => ({
  useTracking: () => ({ trackEvent: jest.fn() }),
}))

describe("HomeHeroUnitFramed", () => {
  const renderBanner = (breakpoint: "xs" | "lg" = "lg") => {
    const { container } = render(
      <MockBoot breakpoint={breakpoint}>
        <HomeHeroUnitFramed index={2} />
      </MockBoot>,
    )

    return container
  }

  it("shows the retrospective header and subheader", () => {
    renderBanner()

    expect(
      screen.getAllByText("A personal retrospective for your year in art.")
        .length,
    ).toBeGreaterThan(0)
    expect(
      screen.getAllByText("The artists, works and moments that made your 2026")
        .length,
    ).toBeGreaterThan(0)
  })

  it("uses the wide framed picture from Force's own images on desktop", () => {
    const container = renderBanner("lg")

    expect(container.querySelector("img")?.getAttribute("src")).toBe(
      "/images/framed/home-hero.jpg",
    )
  })

  it("uses the 3:2 framed picture on phones", () => {
    const container = renderBanner("xs")

    expect(container.querySelector("img")?.getAttribute("src")).toBe(
      "/images/framed/home-hero-small.jpg",
    )
  })
})
