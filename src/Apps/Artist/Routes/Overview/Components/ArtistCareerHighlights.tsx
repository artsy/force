import { ActionType, type ClickedCV, ContextModule } from "@artsy/cohesion"
import {
  Box,
  Column,
  Expandable,
  GridColumns,
  SkeletonText,
} from "@artsy/palette"
import { getArtistHeaderNumberOfInsights } from "Apps/Artist/Components/ArtistHeader/ArtistHeader"
import { ArtistCareerHighlightFragmentContainer } from "Apps/Artist/Routes/Overview/Components/ArtistCareerHighlight"
import { ArtistCareerHighlightRecentShows } from "Apps/Artist/Routes/Overview/Components/ArtistCareerHighlightRecentShows"
import { useArtistStoryVariant } from "Apps/Artist/Utils/useArtistStoryVariant"
import {
  getInsightRows,
  getShowRows,
  type HighlightRow,
} from "Apps/Artist/Routes/Overview/Utils/getArtistHighlightRows"
import { RailHeader } from "Components/Rail/RailHeader"
import { useAnalyticsContext } from "System/Hooks/useAnalyticsContext"
import { SystemQueryRenderer } from "System/Relay/SystemQueryRenderer"
import { Media } from "Utils/Responsive"
import type { ArtistCareerHighlightsQuery } from "__generated__/ArtistCareerHighlightsQuery.graphql"
import type { ArtistCareerHighlights_artist$data } from "__generated__/ArtistCareerHighlights_artist.graphql"
import type { FC } from "react"
import { forwardRef } from "react"
import { createFragmentContainer, graphql } from "react-relay"
import { useTracking } from "react-tracking"

interface ArtistCareerHighlightsProps {
  artist: ArtistCareerHighlights_artist$data
}

const ArtistCareerHighlights: FC<
  React.PropsWithChildren<ArtistCareerHighlightsProps>
> = ({ artist }) => {
  const { trackEvent } = useTracking()
  const { contextPageOwnerType, contextPageOwnerId, contextPageOwnerSlug } =
    useAnalyticsContext()
  const { hasStory: isArtistStoryEnabled } = useArtistStoryVariant()

  if (!artist) {
    return null
  }

  const hasEditorial = (artist.articlesConnection?.totalCount ?? 0) > 0

  const showRows = isArtistStoryEnabled ? getShowRows(artist) : []
  const allInsights = [...getInsightRows(artist.insights ?? []), ...showRows]
  const insights = isArtistStoryEnabled
    ? allInsights
    : allInsights.slice(
        getArtistHeaderNumberOfInsights({ hasEditorial, isArtistStoryEnabled }),
      )

  if (allInsights.length === 0) {
    return null
  }

  const numOfColumns = insights.length > 4 ? 2 : 1
  const mid = Math.ceil(insights.length / 2)
  const columns =
    numOfColumns === 2
      ? [insights.slice(0, mid), insights.slice(mid, insights.length)]
      : [insights]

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

  return (
    <>
      <Media at="xs">
        <Box display="flex" gap={4} flexDirection="column">
          <RailHeader
            title="Highlights and Achievements"
            viewAllHref={`${artist.href}/cv`}
            viewAllLabel="View CV"
            viewAllOnClick={trackClickedCV}
          />

          <Box>
            {allInsights.map((row, index) => {
              return (
                <ArtistCareerHighlightsRow
                  key={getRowKey(row, index)}
                  row={row}
                />
              )
            })}
          </Box>
        </Box>
      </Media>

      {insights.length > 0 && (
        <Media greaterThan="xs">
          <Box display="flex" gap={4} flexDirection="column">
            <RailHeader
              title="Highlights and Achievements"
              viewAllHref={`${artist.href}/cv`}
              viewAllLabel="View CV"
              viewAllOnClick={trackClickedCV}
            />
            <GridColumns gridRowGap={0}>
              {columns.map((column, index) => {
                return (
                  <Column span={6} key={index}>
                    {column.map((row, index) => {
                      return (
                        <ArtistCareerHighlightsRow
                          key={getRowKey(row, index)}
                          row={row}
                        />
                      )
                    })}
                  </Column>
                )
              })}
            </GridColumns>
          </Box>
        </Media>
      )}
    </>
  )
}

export const ArtistCareerHighlightsFragmentContainer = createFragmentContainer(
  ArtistCareerHighlights,
  {
    artist: graphql`
      fragment ArtistCareerHighlights_artist on Artist
      @argumentDefinitions(
        isArtistStoryEnabled: { type: "Boolean", defaultValue: false }
      ) {
        name
        href
        articlesConnection(first: 1) {
          totalCount
        }
        insights(excludeBlanks: true) {
          ...ArtistCareerHighlight_insight
          kind
          entities
          description(format: HTML)
        }
        soloShows: showsConnection(
          first: 5
          sort: START_AT_DESC
          atAFair: false
          soloShow: true
          isReference: true
          visibleToPublic: false
        ) @include(if: $isArtistStoryEnabled) {
          totalCount
          ...ArtistCareerHighlightRecentShows_shows
        }
        fairBooths: showsConnection(
          first: 5
          sort: START_AT_DESC
          atAFair: true
          isReference: true
          visibleToPublic: false
        ) @include(if: $isArtistStoryEnabled) {
          totalCount
          ...ArtistCareerHighlightRecentShows_shows
        }
      }
    `,
  },
)

export const ArtistCareerHighlightsPlaceholder = forwardRef<
  HTMLDivElement,
  React.PropsWithChildren<unknown>
>((_, forwardedRef) => {
  return (
    <Box
      ref={forwardedRef as any}
      display="flex"
      gap={4}
      flexDirection="column"
    >
      <RailHeader
        title="Highlights and Achievements"
        viewAllHref="#"
        viewAllLabel="View CV"
        isLoading
      />

      <GridColumns gridRowGap={0}>
        {[...new Array(2)].map((_, i) => {
          return (
            <Column span={6} key={i}>
              {[...new Array(5)].map((_, j) => {
                return (
                  <Expandable
                    key={[i, j].join("-")}
                    label={
                      <SkeletonText variant="sm-display">
                        Example Label
                      </SkeletonText>
                    }
                    pb={1}
                    disabled
                  >
                    <></>
                  </Expandable>
                )
              })}
            </Column>
          )
        })}
      </GridColumns>
    </Box>
  )
})

export const ArtistCareerHighlightsQueryRenderer: FC<
  React.PropsWithChildren<{
    id: string
  }>
> = ({ id }) => {
  const { hasStory: isArtistStoryEnabled } = useArtistStoryVariant()

  return (
    <SystemQueryRenderer<ArtistCareerHighlightsQuery>
      lazyLoad
      variables={{ id, isArtistStoryEnabled }}
      placeholder={<ArtistCareerHighlightsPlaceholder />}
      query={graphql`
        query ArtistCareerHighlightsQuery(
          $id: String!
          $isArtistStoryEnabled: Boolean!
        ) {
          artist(id: $id) {
            ...ArtistCareerHighlights_artist
              @arguments(isArtistStoryEnabled: $isArtistStoryEnabled)
          }
        }
      `}
      render={({ error, props }) => {
        if (error) {
          console.error(error)
          return null
        }

        if (!props) {
          return <ArtistCareerHighlightsPlaceholder />
        }

        if (props.artist) {
          return (
            <ArtistCareerHighlightsFragmentContainer artist={props.artist} />
          )
        }
      }}
    />
  )
}

const ArtistCareerHighlightsRow: FC<{ row: HighlightRow }> = ({ row }) => {
  if (row.kind === "insight") {
    return (
      <ArtistCareerHighlightFragmentContainer
        insight={row.insight}
        contextModule={ContextModule.artistAchievements}
      />
    )
  }

  return (
    <ArtistCareerHighlightRecentShows
      kind={row.kind}
      shows={row.shows}
      contextModule={ContextModule.artistAchievements}
    />
  )
}

const getRowKey = (row: HighlightRow, index: number) => {
  if (row.kind === "insight") {
    return row.insight.kind ?? index
  }

  return row.kind
}
