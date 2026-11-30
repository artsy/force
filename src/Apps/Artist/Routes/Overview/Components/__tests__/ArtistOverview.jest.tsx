import { screen } from "@testing-library/react"
import { useFlag } from "@unleash/proxy-client-react"
import { ArtistOverviewFragmentContainer } from "Apps/Artist/Routes/Overview/Components/ArtistOverview"
import { MockBoot } from "DevTools/MockBoot"
import { setupTestWrapperTL } from "DevTools/setupTestWrapperTL"
import { graphql } from "react-relay"

jest.unmock("react-relay")
jest.mock("react-tracking")
jest.mock("@unleash/proxy-client-react", () => ({ useFlag: jest.fn() }))

jest.mock("Apps/Artist/Components/ArtistHeader/ArtistHeader", () => ({
  getArtistHeaderNumberOfInsights: () => 0,
}))
jest.mock("Components/ArtistSeriesRail/ArtistSeriesRail", () => ({
  ArtistSeriesRailQueryRenderer: () => null,
  ArtistSeriesRailPlaceholder: () => null,
}))
jest.mock("../ArtistAchievements", () => ({
  ArtistAchievementsQueryRenderer: () => <div>Achievements section</div>,
}))
jest.mock("../ArtistRelatedArtistsRail", () => ({
  ArtistRelatedArtistsRailQueryRenderer: () => <div>Related artists rail</div>,
}))
jest.mock("../ArtistRelatedGeneCategories", () => ({
  ArtistRelatedGeneCategoriesQueryRenderer: () => (
    <div>Related categories rail</div>
  ),
}))
jest.mock("../ArtistCareerHighlights", () => ({
  ArtistCareerHighlightsQueryRenderer: () => <div>Highlights section</div>,
  ArtistCareerHighlightsPlaceholder: () => null,
}))

const { renderWithRelay } = setupTestWrapperTL({
  Component: props => {
    return (
      <MockBoot breakpoint="lg">
        <ArtistOverviewFragmentContainer {...(props as any)} />
      </MockBoot>
    )
  },
  query: graphql`
    query ArtistOverview_Test_Query @relay_test_operation {
      artist(id: "example") {
        ...ArtistOverview_artist
      }
    }
  `,
})

describe("ArtistOverview", () => {
  const artist = {
    internalID: "artist-id",
    href: "/artist/example",
    insights: [{ __typename: "ArtistInsight" }],
    soloShows: { totalCount: 0 },
    fairBooths: { totalCount: 0 },
    articlesConnection: { totalCount: 0 },
    artistSeriesConnection: { totalCount: 0 },
    showsConnection: { totalCount: 0 },
    counts: { relatedArtists: 0 },
    related: { genes: { edges: [] } },
  }

  const relatedRails = {
    counts: { relatedArtists: 3 },
    related: { genes: { edges: [{ node: { __typename: "Gene" } }] } },
  }

  beforeEach(() => {
    ;(useFlag as jest.Mock).mockReturnValue(true)
  })

  it("shows achievements instead of highlights when the flag is on", () => {
    renderWithRelay({ Artist: () => artist })

    expect(screen.getByText("Achievements section")).toBeInTheDocument()
    expect(screen.queryByText("Highlights section")).not.toBeInTheDocument()
  })

  it.each([
    ["solo shows", { soloShows: { totalCount: 1 } }],
    ["fair booths", { fairBooths: { totalCount: 1 } }],
  ])("shows achievements when the artist only has %s", (_, data) => {
    renderWithRelay({
      Artist: () => ({ ...artist, insights: [], ...data }),
    })

    expect(screen.getByText("Achievements section")).toBeInTheDocument()
  })

  it("leaves the related rails to their own section", () => {
    renderWithRelay({ Artist: () => ({ ...artist, ...relatedRails }) })

    expect(screen.queryByText("Related artists rail")).not.toBeInTheDocument()
    expect(
      screen.queryByText("Related categories rail"),
    ).not.toBeInTheDocument()
  })

  it("renders nothing when only the related rails have data", () => {
    const { container } = renderWithRelay({
      Artist: () => ({ ...artist, ...relatedRails, insights: [] }),
    })

    expect(container).toBeEmptyDOMElement()
  })

  it("keeps the empty state when the flag is off", () => {
    ;(useFlag as jest.Mock).mockReturnValue(false)

    renderWithRelay({ Artist: () => ({ ...artist, insights: [] }) })

    expect(
      screen.getByText(
        "We’ll update this area when more information is available.",
      ),
    ).toBeInTheDocument()
  })

  it("keeps today's section when the flag is off", () => {
    ;(useFlag as jest.Mock).mockReturnValue(false)

    renderWithRelay({ Artist: () => ({ ...artist, ...relatedRails }) })

    expect(screen.getByText("Related artists rail")).toBeInTheDocument()

    expect(screen.getByText("Highlights section")).toBeInTheDocument()
    expect(screen.queryByText("Achievements section")).not.toBeInTheDocument()
  })
})
