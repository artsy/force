import { fireEvent, render, screen } from "@testing-library/react"
import { HomeHeroUnits } from "Apps/Home/Components/HomeHeroUnits/HomeHeroUnits"
import { MockBoot } from "DevTools/MockBoot"
import type { HomeHeroUnits_heroUnits$data } from "__generated__/HomeHeroUnits_heroUnits.graphql"
import { useTracking } from "react-tracking"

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

jest.mock("react-tracking")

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
  isLoggedIn = true,
}: {
  hasFramed: boolean
  heroUnits?: HomeHeroUnits_heroUnits$data
  isLoggedIn?: boolean
}) => {
  render(
    <MockBoot context={{ user: isLoggedIn ? { id: "user-id" } : null }}>
      <HomeHeroUnits
        heroUnits={heroUnits}
        hasFramed={hasFramed}
        railPositionY={0}
      />
    </MockBoot>,
  )
}

const FRAMED_LINK_NAME = /A personal retrospective for your year in art/

describe("HomeHeroUnits", () => {
  const trackEvent = jest.fn()

  beforeEach(() => {
    trackEvent.mockClear()
    ;(useTracking as jest.Mock).mockImplementation(() => ({ trackEvent }))
  })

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

  it("tracks the Framed slide's position after the other slides", () => {
    renderHeroUnits({ hasFramed: true, heroUnits: TWO_HERO_UNITS })

    fireEvent.click(screen.getByRole("link", { name: FRAMED_LINK_NAME }))

    expect(trackEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        destination_path: "/framed/2026",
        horizontal_slide_position: 2,
      }),
    )
  })

  it("shows no Framed banner to logged-out visitors", () => {
    renderHeroUnits({ hasFramed: true, isLoggedIn: false })

    expect(
      screen.queryByRole("link", { name: FRAMED_LINK_NAME }),
    ).not.toBeInTheDocument()
  })
})
