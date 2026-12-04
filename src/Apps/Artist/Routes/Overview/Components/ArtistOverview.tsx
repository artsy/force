import { ActionType, type ClickedCV, ContextModule } from "@artsy/cohesion"
import { Stack } from "@artsy/palette"
import { getArtistHeaderNumberOfInsights } from "Apps/Artist/Components/ArtistHeader/ArtistHeader"
import { getArtistAboutContent } from "Apps/Artist/Routes/Overview/Utils/getArtistAboutContent"
import { useArtistStoryVariant } from "Apps/Artist/Utils/useArtistStoryVariant"
import {
  ArtistSeriesRailPlaceholder,
  ArtistSeriesRailQueryRenderer,
} from "Components/ArtistSeriesRail/ArtistSeriesRail"
import { RailHeader } from "Components/Rail/RailHeader"
import { useAnalyticsContext } from "System/Hooks/useAnalyticsContext"
import { SystemQueryRenderer } from "System/Relay/SystemQueryRenderer"
import { useSectionReady } from "Utils/Hooks/useSectionReadiness"
import type { ArtistOverviewQueryRendererQuery } from "__generated__/ArtistOverviewQueryRendererQuery.graphql"
import type { ArtistOverview_artist$data } from "__generated__/ArtistOverview_artist.graphql"
import type * as React from "react"
import type { FC } from "react"
import { createFragmentContainer, graphql } from "react-relay"
import { useTracking } from "react-tracking"
import {
  ArtistCareerHighlightsPlaceholder,
  ArtistCareerHighlightsQueryRenderer,
} from "./ArtistCareerHighlights"
import { ArtistCurrentShowsRailQueryRenderer } from "./ArtistCurrentShowsRail"
import { ArtistOverviewEmpty } from "./ArtistOverviewEmpty"
import { ArtistRelatedArtistsRailQueryRenderer } from "./ArtistRelatedArtistsRail"
import { ArtistRelatedGeneCategoriesQueryRenderer } from "./ArtistRelatedGeneCategories"

type ArtistOverviewQueryRendererProps = {
  id: string
  lazyLoad?: boolean
  onReady?: () => void
}

export const ArtistOverviewQueryRenderer: React.FC<
  ArtistOverviewQueryRendererProps
> = ({ id, lazyLoad, onReady }) => {
  const { handleReady } = useSectionReady({ onReady })
  const { hasStory: isArtistStoryEnabled } = useArtistStoryVariant()

  return (
    <SystemQueryRenderer<ArtistOverviewQueryRendererQuery>
      lazyLoad={lazyLoad}
      placeholder={<ArtistOverviewPlaceholder />}
      query={graphql`
        query ArtistOverviewQueryRendererQuery(
          $artistID: String!
          $isArtistStoryEnabled: Boolean!
        ) @cacheable {
          artist(id: $artistID) {
            ...ArtistOverview_artist
              @arguments(isArtistStoryEnabled: $isArtistStoryEnabled)
          }
        }
      `}
      variables={{ artistID: id, isArtistStoryEnabled }}
      render={({ error, props }) => {
        if (error) {
          handleReady()
          console.error("[ArtistOverview]: Error loading overview", error)
          return null
        }

        if (!props || !props.artist) {
          return <ArtistOverviewPlaceholder />
        }

        handleReady()

        return <ArtistOverviewFragmentContainer artist={props.artist} />
      }}
    />
  )
}

interface ArtistOverviewProps {
  artist: ArtistOverview_artist$data
}

export const ArtistOverview: React.FC<
  React.PropsWithChildren<ArtistOverviewProps>
> = ({ artist }) => {
  const { trackEvent } = useTracking()

  const { contextPageOwnerType, contextPageOwnerId, contextPageOwnerSlug } =
    useAnalyticsContext()

  const { hasStory: isArtistStoryEnabled } = useArtistStoryVariant()
  const hasArtistSeries = (artist.artistSeries?.totalCount ?? 0) > 0
  const hasCurrentShows = (artist.currentShows?.totalCount ?? 0) > 0
  const hasRelatedArtists = (artist.counts?.relatedArtists ?? 0) > 0
  const hasRelatedCategories =
    Array.isArray(artist.related?.genes?.edges) &&
    artist.related.genes.edges.length > 0

  const trackClickedCV = () => {
    if (!contextPageOwnerId) return

    const payload: ClickedCV = {
      action: ActionType.clickedCV,
      context_module: ContextModule.artistAchievements,
      context_page_owner_type: contextPageOwnerType,
      context_page_owner_id: contextPageOwnerId,
      context_page_owner_slug: contextPageOwnerSlug,
    }
    trackEvent(payload)
  }

  // With the flag on, the combined route renders the related rails below Editorial
  if (isArtistStoryEnabled) {
    const content = getArtistAboutContent(artist)

    if (!content.hasAbout) {
      return null
    }

    return (
      <Stack gap={6}>
        {content.hasAchievements && (
          <ArtistCareerHighlightsQueryRenderer id={artist.internalID} />
        )}

        {content.hasArtistSeries && (
          <ArtistSeriesRailQueryRenderer
            id={artist.internalID}
            title={`${artist.name} Series`}
          />
        )}

        {content.hasCurrentShows && (
          <ArtistCurrentShowsRailQueryRenderer id={artist.internalID} />
        )}
      </Stack>
    )
  }

  const hasEditorial = (artist.articlesConnection?.totalCount ?? 0) > 0
  const hasCareerHighlights =
    Array.isArray(artist.insights) &&
    artist.insights.length >
      getArtistHeaderNumberOfInsights({ hasEditorial, isArtistStoryEnabled })

  if (
    !hasCareerHighlights &&
    !hasArtistSeries &&
    !hasCurrentShows &&
    !hasRelatedArtists &&
    !hasRelatedCategories
  ) {
    return (
      <Stack gap={4}>
        <RailHeader
          title="Highlights and Achievements"
          viewAllHref={`${artist.href}/cv`}
          viewAllLabel="View CV"
          viewAllOnClick={trackClickedCV}
        />

        <ArtistOverviewEmpty />
      </Stack>
    )
  }

  return (
    <Stack gap={6}>
      {hasCareerHighlights && (
        <ArtistCareerHighlightsQueryRenderer id={artist.internalID} />
      )}

      {hasArtistSeries && (
        <ArtistSeriesRailQueryRenderer
          id={artist.internalID}
          title={`${artist.name} Series`}
        />
      )}

      {hasCurrentShows && (
        <ArtistCurrentShowsRailQueryRenderer id={artist.internalID} />
      )}

      {hasRelatedArtists && (
        <ArtistRelatedArtistsRailQueryRenderer slug={artist.internalID} />
      )}

      {hasRelatedCategories && (
        <ArtistRelatedGeneCategoriesQueryRenderer slug={artist.internalID} />
      )}
    </Stack>
  )
}

export const ArtistOverviewFragmentContainer = createFragmentContainer(
  ArtistOverview,
  {
    artist: graphql`
      fragment ArtistOverview_artist on Artist
      @argumentDefinitions(
        isArtistStoryEnabled: { type: "Boolean", defaultValue: false }
      ) {
        internalID
        href
        name
        insights(excludeBlanks: true) {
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
        articlesConnection(first: 1) {
          totalCount
        }
        artistSeries: artistSeriesConnection(first: 0) {
          totalCount
        }
        currentShows: showsConnection(first: 0, status: "running") {
          totalCount
        }
        counts {
          relatedArtists
        }
        related {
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

const ArtistOverviewPlaceholder: FC<React.PropsWithChildren<unknown>> = () => {
  return (
    <Stack gap={6}>
      <ArtistCareerHighlightsPlaceholder />
      <ArtistSeriesRailPlaceholder />
    </Stack>
  )
}
