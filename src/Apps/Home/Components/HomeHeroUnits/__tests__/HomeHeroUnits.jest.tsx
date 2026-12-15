import { render, screen } from "@testing-library/react"
import { HomeHeroUnits } from "Apps/Home/Components/HomeHeroUnits/HomeHeroUnits"
import { MockBoot } from "DevTools/MockBoot"
import type { HomeHeroUnits_heroUnits$data } from "__generated__/HomeHeroUnits_heroUnits.graphql"

jest.mock("Components/RailImpression/useRailImpressionTracking", () => ({
  useRailImpressionTracking: () => ({ railImpressionRef: { current: null } }),
}))

const NO_HERO_UNITS = { edges: [] } as unknown as HomeHeroUnits_heroUnits$data

const renderHeroUnits = ({ hasFramed }: { hasFramed: boolean }) => {
  render(
    <MockBoot context={{ user: { id: "user-id" } }}>
      <HomeHeroUnits
        heroUnits={NO_HERO_UNITS}
        hasFramed={hasFramed}
        railPositionY={0}
      />
    </MockBoot>,
  )
}

describe("HomeHeroUnits", () => {
  it("leads with “Your 2026, Framed” for users who have one", () => {
    renderHeroUnits({ hasFramed: true })

    const link = screen.getByRole("link", { name: /Your 2026, Framed/ })
    expect(link).toHaveAttribute("href", "/framed/2026")
  })

  it("shows no Framed banner for everyone else", () => {
    renderHeroUnits({ hasFramed: false })

    expect(
      screen.queryByRole("link", { name: /Your 2026, Framed/ }),
    ).not.toBeInTheDocument()
  })
})
