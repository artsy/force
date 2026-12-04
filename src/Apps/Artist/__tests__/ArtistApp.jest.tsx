import { screen } from "@testing-library/react"
import { useVariant } from "@unleash/proxy-client-react"
import { ArtistApp } from "Apps/Artist/ArtistApp"
import { useArtistStoryVariant } from "Apps/Artist/Utils/useArtistStoryVariant"
import { setupTestWrapperTL } from "DevTools/setupTestWrapperTL"
import { useRouter } from "System/Hooks/useRouter"
import { useTrackFeatureVariantOnMount } from "System/Hooks/useTrackFeatureVariant"
import { findCurrentRoute } from "System/Router/Utils/routeUtils"
import type { ArtistAppTestQuery } from "__generated__/ArtistAppTestQuery.graphql"
import { graphql } from "react-relay"

jest.unmock("react-relay")

jest.mock("System/Router/Utils/routeUtils")
jest.mock("System/Hooks/useRouter")

jest.mock("System/Hooks/useTrackFeatureVariant", () => ({
  useTrackFeatureVariantOnMount: jest.fn(),
}))

jest.mock("Apps/Artist/Components/ArtistMeta/ArtistMeta", () => ({
  ArtistMetaFragmentContainer: () => null,
}))

jest.mock("../Components/ArtistHeader/ArtistHeader", () => ({
  ArtistHeaderFragmentContainer: () => <div data-testid="artist-header" />,
}))

jest.mock("../Components/ArtistStoryHeader/ArtistStoryHeader", () => ({
  ArtistStoryHeader: () => <div data-testid="artist-story-header" />,
}))

jest.mock("../Components/ArtistBackLink.tsx", () => ({
  ArtistBackLinkFragmentContainer: () => null,
}))

// Stands in for the page body, which reads the same hook
const HasStoryProbe = () => {
  const { hasStory } = useArtistStoryVariant()

  return <div data-testid="has-story">{String(hasStory)}</div>
}

describe("ArtistApp", () => {
  const mockfindCurrentRoute = findCurrentRoute as jest.Mock
  const mockUseVariant = useVariant as jest.Mock
  const mockTrackVariant = useTrackFeatureVariantOnMount as jest.Mock
  const mockUseRouter = useRouter as jest.Mock

  beforeEach(() => {
    mockUseRouter.mockReturnValue({
      match: { params: { artistID: "artist-slug" } },
    })
  })

  const { renderWithRelay } = setupTestWrapperTL<ArtistAppTestQuery>({
    Component: props => {
      return (
        <ArtistApp artist={props.artist!}>
          <HasStoryProbe />
        </ArtistApp>
      )
    },
    query: graphql`
      query ArtistAppTestQuery @relay_test_operation {
        artist(id: "example") {
          ...ArtistApp_artist
        }
      }
    `,
  })

  describe("for default routes", () => {
    it("renders core layout elements", () => {
      mockfindCurrentRoute.mockImplementation(() => ({}))

      const { container } = renderWithRelay(
        {
          Artist: () => ({
            statuses: {
              auctionLots: true,
              artworks: true,
            },
          }),
        },
        { match: { params: { artworkId: undefined } } },
      )

      // The app-level shell renders a jump target for nested routes
      expect(
        container.querySelector("#JUMP--artistContentArea"),
      ).toBeInTheDocument()
    })

    it("does not render navigation tabs at the app level", () => {
      mockfindCurrentRoute.mockImplementation(() => ({}))
      renderWithRelay(
        {
          Artist: () => ({
            slug: "artist-slug",
            statuses: {
              auctionLots: true,
              artworks: true,
            },
          }),
        },
        { match: { params: { artworkId: undefined } } },
      )

      expect(
        screen.queryByRole("link", { name: "Artworks" }),
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole("link", { name: "Auction Results" }),
      ).not.toBeInTheDocument()
      expect(
        screen.queryByRole("link", { name: "About" }),
      ).not.toBeInTheDocument()
    })
  })

  describe("header", () => {
    beforeEach(() => {
      mockfindCurrentRoute.mockImplementation(() => ({}))
    })

    afterEach(() => {
      mockUseVariant.mockReturnValue({ name: "disabled" })
    })

    const COVER_ARTWORK = {
      imageTitle: "Cover artwork",
      image: { src: "https://example.com/cover.jpg", width: 800, height: 1000 },
    }

    const BIOGRAPHY = { text: "Artist biography.", credit: null }

    const INELIGIBLE_ARTISTS: [string, Record<string, unknown>][] = [
      ["a bio but no image", { biographyBlurb: BIOGRAPHY }],
      [
        "an image but no bio",
        {
          coverArtwork: COVER_ARTWORK,
          biographyBlurb: { text: "", credit: null },
        },
      ],
    ]

    const renderWithArtist = (artist: Record<string, unknown>) => {
      return renderWithRelay(
        {
          Artist: () => ({
            slug: "artist-slug",
            featuredStory: null,
            coverArtwork: null,
            ...artist,
          }),
        },
        { match: { params: { artworkId: undefined } } },
      )
    }

    describe.each(["image-experiment", "video-experiment"])(
      "in the %s variant",
      name => {
        beforeEach(() => {
          mockUseVariant.mockReturnValue({ name })
        })

        it("shows the Story header for an artist with an image and a bio, even without a Story", () => {
          renderWithArtist({
            coverArtwork: COVER_ARTWORK,
            biographyBlurb: BIOGRAPHY,
          })

          expect(screen.getByTestId("artist-story-header")).toBeInTheDocument()
          expect(screen.queryByTestId("artist-header")).not.toBeInTheDocument()
        })

        it("shows the story body for an artist with an image and a bio", () => {
          renderWithArtist({
            coverArtwork: COVER_ARTWORK,
            biographyBlurb: BIOGRAPHY,
          })

          expect(screen.getByTestId("has-story")).toHaveTextContent("true")
        })

        it("tracks the variant for an artist with an image and a bio", () => {
          renderWithArtist({
            coverArtwork: COVER_ARTWORK,
            biographyBlurb: BIOGRAPHY,
          })

          expect(mockTrackVariant).toHaveBeenLastCalledWith({
            experimentName: "fireworksq4_artist-story",
            variantName: name,
          })
        })

        it("skips tracking while the route points at a different artist than the loaded data", () => {
          mockUseRouter.mockReturnValue({
            match: { params: { artistID: "next-artist-slug" } },
          })

          renderWithArtist({
            coverArtwork: COVER_ARTWORK,
            biographyBlurb: BIOGRAPHY,
          })

          expect(mockTrackVariant).toHaveBeenLastCalledWith({
            experimentName: "fireworksq4_artist-story",
            variantName: "disabled",
          })
        })

        it.each(INELIGIBLE_ARTISTS)(
          "keeps today's page and skips tracking for an artist with %s",
          (_, artist) => {
            renderWithArtist(artist)

            expect(screen.getByTestId("artist-header")).toBeInTheDocument()
            expect(
              screen.queryByTestId("artist-story-header"),
            ).not.toBeInTheDocument()
            expect(screen.getByTestId("has-story")).toHaveTextContent("false")
            expect(mockTrackVariant).toHaveBeenLastCalledWith({
              experimentName: "fireworksq4_artist-story",
              variantName: "disabled",
            })
          },
        )
      },
    )

    describe("in the control variant", () => {
      beforeEach(() => {
        mockUseVariant.mockReturnValue({ name: "control" })
      })

      it("shows today's header even with an image and a bio", () => {
        renderWithArtist({
          coverArtwork: COVER_ARTWORK,
          biographyBlurb: BIOGRAPHY,
        })

        expect(screen.getByTestId("artist-header")).toBeInTheDocument()
        expect(
          screen.queryByTestId("artist-story-header"),
        ).not.toBeInTheDocument()
      })

      it("tracks the variant for an artist with an image and a bio", () => {
        renderWithArtist({
          coverArtwork: COVER_ARTWORK,
          biographyBlurb: BIOGRAPHY,
        })

        expect(mockTrackVariant).toHaveBeenLastCalledWith({
          experimentName: "fireworksq4_artist-story",
          variantName: "control",
        })
      })

      it.each(INELIGIBLE_ARTISTS)(
        "skips tracking for an artist with %s",
        (_, artist) => {
          renderWithArtist(artist)

          expect(mockTrackVariant).toHaveBeenLastCalledWith({
            experimentName: "fireworksq4_artist-story",
            variantName: "disabled",
          })
        },
      )
    })
  })
})
