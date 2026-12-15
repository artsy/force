import { render, screen } from "@testing-library/react"
import { HomeHeroUnits } from "Apps/Home/Components/HomeHeroUnits/HomeHeroUnits"
import { MockBoot } from "DevTools/MockBoot"
import type { HomeHeroUnits_heroUnits$data } from "__generated__/HomeHeroUnits_heroUnits.graphql"

jest.mock("Apps/Home/Components/HomeHeroUnits/HomeHeroUnit", () => ({
  ...jest.requireActual("Apps/Home/Components/HomeHeroUnits/HomeHeroUnit"),
  HomeHeroUnitFragmentContainer: ({ heroUnit, index }) => {
    return (
      <a href={`/hero/${index}`} aria-label={heroUnit.title}>
        {heroUnit.title}
      </a>
    )
  },
}))

jest.mock("Components/RailImpression/useRailImpressionTracking", () => ({
  useRailImpressionTracking: () => ({ railImpressionRef: { current: null } }),
}))

const NO_HERO_UNITS = { edges: [] } as unknown as HomeHeroUnits_heroUnits$data

const TWO_HERO_UNITS = {
  edges: [{ node: { title: "First" } }, { node: { title: "Second" } }],
} as unknown as HomeHeroUnits_heroUnits$data

const renderHeroUnits = ({
  hasFramed,
  heroUnits = NO_HERO_UNITS,
}: {
  hasFramed: boolean
  heroUnits?: HomeHeroUnits_heroUnits$data
}) => {
  render(
    <MockBoot context={{ user: { id: "user-id" } }}>
      <HomeHeroUnits
        heroUnits={heroUnits}
        hasFramed={hasFramed}
        railPositionY={0}
      />
    </MockBoot>,
  )
}

describe("HomeHeroUnits", () => {
  it("ends with “Your 2026, Framed” for users who have one", () => {
    renderHeroUnits({ hasFramed: true, heroUnits: TWO_HERO_UNITS })

    const slides = screen
      .getAllByRole("link")
      .filter(link => link.getAttribute("href") !== "#")
      .map(link => link.getAttribute("aria-label"))
    expect(slides.slice(-3)).toEqual([
      "First",
      "Second",
      expect.stringMatching(/^A personal retrospective for your year in art/),
    ])
    expect(
      screen.getByRole("link", {
        name: /A personal retrospective for your year in art/,
      }),
    ).toHaveAttribute("href", "/framed/2026")
  })

  it("shows no Framed banner for everyone else", () => {
    renderHeroUnits({ hasFramed: false })

    expect(
      screen.queryByRole("link", {
        name: /A personal retrospective for your year in art/,
      }),
    ).not.toBeInTheDocument()
  })
})
