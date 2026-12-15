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

  it("shows the Year in Art header, body and button", () => {
    renderBanner()

    expect(
      screen.getByRole("heading", {
        name: "Your Year in Art",
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        "Revisit the discoveries and standout works that made 2026 memorable.",
      ),
    ).toBeInTheDocument()
    expect(screen.getByText("See the Highlights")).toBeInTheDocument()
  })

  it.each(["lg", "xs"] as const)(
    "names the campaign in the picture's alt text (%s)",
    breakpoint => {
      renderBanner(breakpoint)

      expect(screen.getByRole("img")).toHaveAttribute(
        "alt",
        "Your 2026, Framed",
      )
    },
  )

  it("uses the wide framed picture from Force's own images on desktop", () => {
    const container = renderBanner("lg")

    expect(container.querySelector("img")?.getAttribute("src")).toBe(
      "/images/framed/home-hero.jpg",
    )
  })

  it("uses the 3:2 framed picture from files.artsy.net on phones", () => {
    const container = renderBanner("xs")

    expect(container.querySelector("img")?.getAttribute("src")).toBe(
      "https://d7hftxdivxxvm.cloudfront.net?height=666&quality=80&resize_to=fit&src=https%3A%2F%2Ffiles.artsy.net%2Fimages%2Fhome-hero-small.jpg&width=1000",
    )
  })
})
