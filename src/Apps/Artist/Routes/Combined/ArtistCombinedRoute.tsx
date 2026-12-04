import {
  Box,
  Separator,
  Spacer,
  Spinner,
  Stack,
  Text,
  useTheme,
} from "@artsy/palette"
import { useFlag } from "@unleash/proxy-client-react"
import {
  ArtistAuctionResultsQueryRenderer,
  useScrollToTopOfAuctionResults,
} from "Apps/Artist/Routes/AuctionResults/ArtistAuctionResults"
import { MarketStatsQueryRenderer } from "Apps/Artist/Routes/AuctionResults/Components/MarketStats"
import { ArtistCombinedNav } from "Apps/Artist/Routes/Combined/Components/ArtistCombinedNav"
import { ArtistEditorialNewsGridQueryRenderer } from "Apps/Artist/Routes/Overview/Components/ArtistEditorialNewsGrid"
import { ArtistOverviewQueryRenderer } from "Apps/Artist/Routes/Overview/Components/ArtistOverview"
import { ArtistRelatedArtistsRailQueryRenderer } from "Apps/Artist/Routes/Overview/Components/ArtistRelatedArtistsRail"
import { ArtistRelatedGeneCategoriesQueryRenderer } from "Apps/Artist/Routes/Overview/Components/ArtistRelatedGeneCategories"
import { ArtistSocialRailQueryRenderer } from "Apps/Artist/Routes/Overview/Components/ArtistSocialRail"
import { getArtistAboutContent } from "Apps/Artist/Routes/Overview/Utils/getArtistAboutContent"
import { ArtistArtworkFilterQueryRenderer } from "Apps/Artist/Routes/WorksForSale/Components/ArtistArtworkFilter"
import { useArtistStoryVariant } from "Apps/Artist/Utils/useArtistStoryVariant"
import { Z } from "Apps/Components/constants"
import { useRouter } from "System/Hooks/useRouter"
import { useJump } from "Utils/Hooks/useJump"
import { Section, SectionNavProvider } from "Utils/Hooks/useSectionNav"
import { useSectionReadiness } from "Utils/Hooks/useSectionReadiness"
import { extractNodes } from "Utils/extractNodes"
import type { ArtistCombinedRoute_artist$data } from "__generated__/ArtistCombinedRoute_artist.graphql"
import type * as React from "react"
import { useEffect, useMemo, useRef } from "react"
import { createFragmentContainer, graphql } from "react-relay"

interface ArtistCombinedRouteProps {
  artist: ArtistCombinedRoute_artist$data
}

const ArtistCombinedRoute: React.FC<
  React.PropsWithChildren<ArtistCombinedRouteProps>
> = ({ artist }) => {
  const { handleScrollToTop } = useScrollToTopOfAuctionResults()

  const { jumpTo } = useJump()

  const isInstagramFeedEnabled = useFlag(
    "hack16_connect-instagram-feed-artist-pages",
  )
  const { hasStory: isArtistStoryEnabled } = useArtistStoryVariant()

  const hasSocial = isInstagramFeedEnabled && !!artist.instagramHandle

  // Hidden whenever the section would only show one of its empty states
  const hasAuctionResults =
    !isArtistStoryEnabled ||
    (!!artist.statuses?.auctionLots &&
      extractNodes(artist.auctionResultsConnection).length > 0)

  const hasAbout =
    !isArtistStoryEnabled || getArtistAboutContent(artist).hasAbout
  const hasRelatedArtists = !!extractNodes(artist.related?.artistsConnection)
    .length
  const hasRelatedCategories = !!extractNodes(artist.related?.genes).length
  const hasRelated = hasRelatedArtists || hasRelatedCategories

  const { lazy, markReady, waitUntil, navigating } = useSectionReadiness([
    "artworks",
    "market",
    "auction",
    "about",
    "editorial",
    "social",
  ])

  const { theme } = useTheme()

  const loading = useMemo(() => {
    return Object.values(navigating).some(Boolean)
  }, [navigating])

  const {
    match: { location },
  } = useRouter()
  // `null` means nothing has been handled yet; `undefined` is the key of a fresh
  // page load's location. So this must start as `null`, not `undefined`.
  const handledLocationKey = useRef<string | undefined | null>(null)

  // When the page is accessed via a URL that contains a hash to a jump link
  // anchor -- as in the case of the 301 redirects we've set up --
  // we scroll to the appropriate section and clean up the URL.
  //
  // Uses window.history.replaceState instead of router.replace to avoid
  // triggering an extra pageview from Farce's UPDATE_LOCATION action. Because
  // of that, the router's location keeps the hash, so we track which history
  // entry was handled rather than re-jumping whenever this effect re-runs.
  useEffect(() => {
    if (handledLocationKey.current === location.key) return

    const scrollToSectionFromHash = async () => {
      if (location.hash === "#JUMP--marketSignalsTop") {
        handledLocationKey.current = location.key
        if (hasAuctionResults) {
          await waitUntil("auction")
          jumpTo("marketSignalsTop", { offset: 40 })
        }
        // Remove the hash from the URL
        const newPath = location.pathname + location.search
        window.history.replaceState({}, "", newPath)
      } else if (location.hash === "#JUMP--artistAboutTop") {
        handledLocationKey.current = location.key
        if (hasAbout) {
          await waitUntil("about")
          jumpTo("artistAboutTop", { offset: 40 })
        }
        // Remove the hash from the URL
        const newPath = location.pathname + location.search
        window.history.replaceState({}, "", newPath)
      }
    }

    scrollToSectionFromHash()
  }, [location, jumpTo, waitUntil, hasAuctionResults, hasAbout])

  useEffect(() => {
    if (hasAuctionResults) return

    markReady("market")
    markReady("auction")
  }, [hasAuctionResults, markReady])

  useEffect(() => {
    if (hasAbout) return

    markReady("about")
  }, [hasAbout, markReady])

  return (
    <SectionNavProvider>
      {loading && (
        <Box
          position="fixed"
          top="50%"
          left="50%"
          bg={theme.effects.backdrop}
          width={80}
          height={80}
          borderRadius={2}
          justifyContent="center"
          alignItems="center"
          zIndex={Z.toasts}
          style={{ transform: "translate(-50%, -50%)" }}
        >
          <Spinner />
        </Box>
      )}

      <ArtistCombinedNav
        waitUntil={waitUntil}
        navigating={navigating}
        hasSocial={hasSocial}
        hasAuctionResults={hasAuctionResults}
        hasAbout={hasAbout}
      />

      <Spacer y={2} />

      <Section id="artistArtworksTop">
        <Text variant="lg-display" as="h2">
          Artworks
        </Text>

        <Spacer y={2} />

        <ArtistArtworkFilterQueryRenderer
          id={artist.internalID}
          lazyLoad={lazy.artworks}
          onReady={() => markReady("artworks")}
        />
      </Section>

      {hasAuctionResults && (
        <>
          <Separator my={4} />

          <Section id="marketSignalsTop">
            <MarketStatsQueryRenderer
              id={artist.internalID}
              onRendered={handleScrollToTop}
              onReady={() => markReady("market")}
              lazyLoad={lazy.market}
            />

            <Spacer y={6} />

            <Text variant="lg-display" as="h2">
              Auction Results
            </Text>

            <Spacer y={2} />

            <ArtistAuctionResultsQueryRenderer
              id={artist.internalID}
              lazyLoad={lazy.auction}
              truncate
              onReady={() => markReady("auction")}
            />
          </Section>
        </>
      )}

      {hasAbout && (
        <>
          <Separator my={4} />

          <Section id="artistAboutTop">
            <ArtistOverviewQueryRenderer
              id={artist.internalID}
              lazyLoad={lazy.about}
              onReady={() => markReady("about")}
            />
          </Section>
        </>
      )}

      <Separator my={4} />

      <Section id="artistEditorialTop">
        <ArtistEditorialNewsGridQueryRenderer
          id={artist.internalID}
          onReady={() => markReady("editorial")}
        />
      </Section>

      {hasSocial && (
        <>
          <Separator my={4} />

          <Section id="artistSocialTop">
            <ArtistSocialRailQueryRenderer
              id={artist.internalID}
              lazyLoad={lazy.social}
              onReady={() => markReady("social")}
            />
          </Section>
        </>
      )}

      {isArtistStoryEnabled && hasRelated && (
        <>
          <Separator my={4} />

          <Section id="artistRelatedTop">
            <Stack gap={6}>
              {hasRelatedArtists && (
                <ArtistRelatedArtistsRailQueryRenderer
                  slug={artist.internalID}
                />
              )}

              {hasRelatedCategories && (
                <ArtistRelatedGeneCategoriesQueryRenderer
                  slug={artist.internalID}
                />
              )}
            </Stack>
          </Section>
        </>
      )}
    </SectionNavProvider>
  )
}

export const ArtistCombinedRouteFragmentContainer = createFragmentContainer(
  ArtistCombinedRoute,
  {
    artist: graphql`
      fragment ArtistCombinedRoute_artist on Artist
      @argumentDefinitions(
        isArtistStoryEnabled: { type: "Boolean", defaultValue: false }
      ) {
        internalID
        instagramHandle
        statuses @include(if: $isArtistStoryEnabled) {
          auctionLots
        }
        auctionResultsConnection(first: 1) @include(if: $isArtistStoryEnabled) {
          edges {
            node {
              __typename
            }
          }
        }
        insights(excludeBlanks: true) @include(if: $isArtistStoryEnabled) {
          __typename
        }
        soloShows: showsConnection(
          first: 0
          atAFair: false
          soloShow: true
          isReference: true
          visibleToPublic: false
        ) @include(if: $isArtistStoryEnabled) {
          totalCount
        }
        fairBooths: showsConnection(
          first: 0
          atAFair: true
          isReference: true
          visibleToPublic: false
        ) @include(if: $isArtistStoryEnabled) {
          totalCount
        }
        artistSeries: artistSeriesConnection(first: 0)
          @include(if: $isArtistStoryEnabled) {
          totalCount
        }
        currentShows: showsConnection(first: 0, status: "running")
          @include(if: $isArtistStoryEnabled) {
          totalCount
        }
        related @include(if: $isArtistStoryEnabled) {
          artistsConnection(kind: MAIN, first: 1) {
            edges {
              node {
                __typename
              }
            }
          }
          genes(first: 1) {
            edges {
              node {
                __typename
              }
            }
          }
        }
      }
    `,
  },
)
