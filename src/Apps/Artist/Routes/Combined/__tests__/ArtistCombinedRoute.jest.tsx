import { render, screen, waitFor } from "@testing-library/react"
import { ArtistCombinedRouteFragmentContainer } from "Apps/Artist/Routes/Combined/ArtistCombinedRoute"
import { useRouter } from "System/Hooks/useRouter"
import { useJump } from "Utils/Hooks/useJump"

jest.mock("System/Hooks/useRouter")
jest.mock("Utils/Hooks/useJump", () => ({
  ...jest.requireActual("Utils/Hooks/useJump"),
  useJump: jest.fn(),
}))
const mockMarkReady = jest.fn()
const mockWaitUntil = jest.fn(() => Promise.resolve())
const mockUseFlag = jest.fn()
const mockUseVariant = jest.fn()

jest.mock("Utils/Hooks/useSectionReadiness", () => ({
  useSectionReadiness: () => ({
    lazy: {},
    markReady: mockMarkReady,
    waitUntil: mockWaitUntil,
    navigating: {},
  }),
}))
jest.mock("Utils/Hooks/useIntersectionObserver", () => ({
  useIntersectionObserver: () => ({ ref: { current: null } }),
}))
jest.mock("@unleash/proxy-client-react", () => ({
  useFlag: (name: string) => mockUseFlag(name),
  useVariant: (name: string) => mockUseVariant(name),
}))
jest.mock("Apps/Artist/Routes/AuctionResults/ArtistAuctionResults", () => ({
  ArtistAuctionResultsQueryRenderer: () => <div>Auction results section</div>,
  useScrollToTopOfAuctionResults: () => ({ handleScrollToTop: jest.fn() }),
}))
jest.mock("Apps/Artist/Routes/AuctionResults/Components/MarketStats", () => ({
  MarketStatsQueryRenderer: () => null,
}))
jest.mock("Apps/Artist/Routes/Combined/Components/ArtistCombinedNav", () => ({
  ArtistCombinedNav: () => null,
}))
jest.mock(
  "Apps/Artist/Routes/Overview/Components/ArtistEditorialNewsGrid",
  () => ({ ArtistEditorialNewsGridQueryRenderer: () => null }),
)
jest.mock("Apps/Artist/Routes/Overview/Components/ArtistOverview", () => ({
  ArtistOverviewQueryRenderer: () => <div>About section</div>,
}))
jest.mock(
  "Apps/Artist/Routes/Overview/Components/ArtistRelatedArtistsRail",
  () => ({
    ArtistRelatedArtistsRailQueryRenderer: () => (
      <div>Related artists rail</div>
    ),
  }),
)
jest.mock(
  "Apps/Artist/Routes/Overview/Components/ArtistRelatedGeneCategories",
  () => ({
    ArtistRelatedGeneCategoriesQueryRenderer: () => (
      <div>Related categories rail</div>
    ),
  }),
)
jest.mock("Apps/Artist/Routes/Overview/Components/ArtistSocialRail", () => ({
  ArtistSocialRailQueryRenderer: () => null,
}))
jest.mock(
  "Apps/Artist/Routes/WorksForSale/Components/ArtistArtworkFilter",
  () => ({ ArtistArtworkFilterQueryRenderer: () => null }),
)

const mockUseRouter = useRouter as jest.Mock
const mockUseJump = useJump as jest.Mock

const artist = {
  internalID: "artist-id",
  instagramHandle: null,
  statuses: { auctionLots: false },
  auctionResultsConnection: { edges: [] },
  related: {
    artistsConnection: { edges: [{ node: { __typename: "Artist" } }] },
    genes: { edges: [{ node: { __typename: "Gene" } }] },
  },
} as any

const enableArtistStoryFlag = () => {
  mockUseVariant.mockReturnValue({ name: "image-experiment" })
}

const setLocation = (location: { hash: string; key?: string }) => {
  mockUseRouter.mockImplementation(() => ({
    match: {
      location: { pathname: "/artist/example", search: "", ...location },
    },
  }))
}

describe("ArtistCombinedRoute", () => {
  const jumpTo = jest.fn()

  beforeEach(() => {
    jumpTo.mockClear()
    mockMarkReady.mockClear()
    mockWaitUntil.mockClear()
    mockUseFlag.mockReturnValue(false)
    mockUseVariant.mockReturnValue({ name: "disabled" })
    mockUseJump.mockImplementation(() => ({ jumpTo }))
  })

  it("jumps to the market signals section when the location has its hash", async () => {
    setLocation({ hash: "#JUMP--marketSignalsTop", key: "first" })

    render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

    await waitFor(() => {
      expect(jumpTo).toHaveBeenCalledWith("marketSignalsTop", { offset: 40 })
    })
  })

  it("jumps again on a later navigation to the same hash", async () => {
    setLocation({ hash: "#JUMP--marketSignalsTop", key: "first" })

    const { rerender } = render(
      <ArtistCombinedRouteFragmentContainer artist={artist} />,
    )

    await waitFor(() => expect(jumpTo).toHaveBeenCalledTimes(1))

    setLocation({ hash: "#JUMP--marketSignalsTop", key: "second" })
    rerender(<ArtistCombinedRouteFragmentContainer artist={artist} />)

    await waitFor(() => expect(jumpTo).toHaveBeenCalledTimes(2))
  })

  it("does not jump again when re-rendering the same navigation", async () => {
    setLocation({ hash: "#JUMP--marketSignalsTop", key: "first" })

    const { rerender } = render(
      <ArtistCombinedRouteFragmentContainer artist={artist} />,
    )

    await waitFor(() => expect(jumpTo).toHaveBeenCalledTimes(1))

    const nextJumpTo = jest.fn()
    mockUseJump.mockImplementation(() => ({ jumpTo: nextJumpTo }))
    rerender(<ArtistCombinedRouteFragmentContainer artist={artist} />)

    await new Promise(resolve => setTimeout(resolve, 0))

    expect(jumpTo).toHaveBeenCalledTimes(1)
    expect(nextJumpTo).not.toHaveBeenCalled()
  })

  it("jumps on a fresh page load where the location has no key", async () => {
    setLocation({ hash: "#JUMP--marketSignalsTop" })

    const { rerender } = render(
      <ArtistCombinedRouteFragmentContainer artist={artist} />,
    )

    await waitFor(() => expect(jumpTo).toHaveBeenCalledTimes(1))

    rerender(<ArtistCombinedRouteFragmentContainer artist={artist} />)

    await new Promise(resolve => setTimeout(resolve, 0))

    expect(jumpTo).toHaveBeenCalledTimes(1)
  })

  it("jumps to the about section when the location has its hash", async () => {
    setLocation({ hash: "#JUMP--artistAboutTop", key: "first" })

    render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

    await waitFor(() => {
      expect(jumpTo).toHaveBeenCalledWith("artistAboutTop", { offset: 40 })
    })
  })

  it("removes the hash from the URL after jumping", async () => {
    const replaceState = jest.spyOn(window.history, "replaceState")
    setLocation({ hash: "#JUMP--marketSignalsTop", key: "first" })

    render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

    await waitFor(() => {
      expect(replaceState).toHaveBeenCalledWith({}, "", "/artist/example")
    })

    replaceState.mockRestore()
  })

  describe("Auction Results", () => {
    const auctionLots = {
      statuses: { auctionLots: true },
      auctionResultsConnection: {
        edges: [{ node: { __typename: "AuctionResult" } }],
      },
    }

    it("shows the section when the artist has auction results", () => {
      enableArtistStoryFlag()
      setLocation({ hash: "" })

      render(
        <ArtistCombinedRouteFragmentContainer
          artist={{ ...artist, ...auctionLots }}
        />,
      )

      expect(screen.getByText("Auction results section")).toBeInTheDocument()
      expect(mockMarkReady).not.toHaveBeenCalledWith("auction")
    })

    it.each([
      ["auctionLots is false", { statuses: { auctionLots: false } }],
      ["there are no lots", { auctionResultsConnection: { edges: [] } }],
    ])("hides the section when %s", (_, data) => {
      enableArtistStoryFlag()
      setLocation({ hash: "" })

      render(
        <ArtistCombinedRouteFragmentContainer
          artist={{ ...artist, ...auctionLots, ...data }}
        />,
      )

      expect(
        screen.queryByText("Auction results section"),
      ).not.toBeInTheDocument()
    })

    it("marks the hidden sections ready so the later tabs don't wait on them", () => {
      enableArtistStoryFlag()
      setLocation({ hash: "" })

      render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

      expect(mockMarkReady).toHaveBeenCalledWith("market")
      expect(mockMarkReady).toHaveBeenCalledWith("auction")
    })

    it("keeps the section with no results when the flag is off", () => {
      setLocation({ hash: "" })

      render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

      expect(screen.getByText("Auction results section")).toBeInTheDocument()
    })

    it("skips the jump and still cleans the URL for the market signals hash when the section is hidden", async () => {
      enableArtistStoryFlag()
      const replaceState = jest.spyOn(window.history, "replaceState")
      setLocation({ hash: "#JUMP--marketSignalsTop", key: "first" })

      render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

      await waitFor(() => {
        expect(replaceState).toHaveBeenCalledWith({}, "", "/artist/example")
      })

      expect(mockWaitUntil).not.toHaveBeenCalledWith("auction")
      expect(jumpTo).not.toHaveBeenCalled()

      replaceState.mockRestore()
    })
  })

  describe("About", () => {
    it("shows the section when the artist has something for it", () => {
      enableArtistStoryFlag()
      setLocation({ hash: "" })

      render(
        <ArtistCombinedRouteFragmentContainer
          artist={{ ...artist, insights: [{ __typename: "ArtistInsight" }] }}
        />,
      )

      expect(screen.getByText("About section")).toBeInTheDocument()
      expect(mockMarkReady).not.toHaveBeenCalledWith("about")
    })

    it("hides the section and marks it ready when it has nothing to show", () => {
      enableArtistStoryFlag()
      setLocation({ hash: "" })

      render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

      expect(screen.queryByText("About section")).not.toBeInTheDocument()
      expect(mockMarkReady).toHaveBeenCalledWith("about")
    })

    it("keeps the empty section when the flag is off", () => {
      setLocation({ hash: "" })

      render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

      expect(screen.getByText("About section")).toBeInTheDocument()
    })

    it("skips the jump and still cleans the URL for the about hash when the section is hidden", async () => {
      enableArtistStoryFlag()
      const replaceState = jest.spyOn(window.history, "replaceState")
      setLocation({ hash: "#JUMP--artistAboutTop", key: "first" })

      render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

      await waitFor(() => {
        expect(replaceState).toHaveBeenCalledWith({}, "", "/artist/example")
      })

      expect(mockWaitUntil).not.toHaveBeenCalledWith("about")
      expect(jumpTo).not.toHaveBeenCalled()

      replaceState.mockRestore()
    })
  })

  describe("Related section", () => {
    it.each([
      ["artistsConnection", "Related artists rail", "Related categories rail"],
      ["genes", "Related categories rail", "Related artists rail"],
    ])(
      "hides a rail when its %s list is empty",
      (field, hiddenRail, shownRail) => {
        enableArtistStoryFlag()
        setLocation({ hash: "" })

        render(
          <ArtistCombinedRouteFragmentContainer
            artist={{
              ...artist,
              related: { ...artist.related, [field]: { edges: [] } },
            }}
          />,
        )

        expect(screen.queryByText(hiddenRail)).not.toBeInTheDocument()
        expect(screen.getByText(shownRail)).toBeInTheDocument()
      },
    )

    it("leaves the related rails in the overview when the flag is off", () => {
      setLocation({ hash: "" })

      render(<ArtistCombinedRouteFragmentContainer artist={artist} />)

      expect(screen.queryByText("Related artists rail")).not.toBeInTheDocument()
      expect(
        screen.queryByText("Related categories rail"),
      ).not.toBeInTheDocument()
    })
  })
})
