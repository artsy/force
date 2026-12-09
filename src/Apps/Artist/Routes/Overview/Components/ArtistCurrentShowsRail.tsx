import { ContextModule, OwnerType, clickedEntityGroup } from "@artsy/cohesion"
import * as DeprecatedAnalyticsSchema from "@artsy/cohesion/dist/DeprecatedSchema"
import { Box, Skeleton } from "@artsy/palette"
import { useArtistStoryVariant } from "Apps/Artist/Utils/useArtistStoryVariant"
import {
  CellShowFragmentContainer,
  CellShowPlaceholder,
} from "Components/Cells/CellShow"
import { Rail } from "Components/Rail/Rail"
import { useAnalyticsContext } from "System/Hooks/useAnalyticsContext"
import { SystemQueryRenderer } from "System/Relay/SystemQueryRenderer"
import { extractNodes } from "Utils/extractNodes"
import type { ArtistCurrentShowsRailQuery } from "__generated__/ArtistCurrentShowsRailQuery.graphql"
import type { ArtistCurrentShowsRail_artist$data } from "__generated__/ArtistCurrentShowsRail_artist.graphql"
import { createFragmentContainer, graphql } from "react-relay"
import { useTracking } from "react-tracking"

interface ArtistCurrentShowsRailProps {
  artist: ArtistCurrentShowsRail_artist$data
}

const ArtistCurrentShowsRail: React.FC<
  React.PropsWithChildren<ArtistCurrentShowsRailProps>
> = ({ artist }) => {
  const tracking = useTracking()
  const { contextPageOwnerId, contextPageOwnerSlug, contextPageOwnerType } =
    useAnalyticsContext()
  const { hasStory } = useArtistStoryVariant()

  const shows = extractNodes(artist.showsConnection)

  if (shows.length === 0) {
    return null
  }

  return (
    <Box>
      <Rail
        title={`Shows Featuring ${artist.name}`}
        alignItems="flex-start"
        showProgress={!hasStory}
        viewAllLabel="View All Shows"
        viewAllHref={`${artist.href}/shows`}
        viewAllOnClick={() => {
          tracking.trackEvent(
            clickedEntityGroup({
              contextModule: ContextModule.currentShowsRail,
              contextPageOwnerId,
              contextPageOwnerSlug,
              contextPageOwnerType: contextPageOwnerType!,
              destinationPageOwnerType: OwnerType.artist,
              destinationPageOwnerId: artist.internalID,
              destinationPageOwnerSlug: artist.slug,
              type: "viewAll",
            }),
          )
        }}
        getItems={() => {
          return shows.map((show, index) => {
            return (
              <CellShowFragmentContainer
                key={show.internalID}
                show={show}
                onClick={() => {
                  tracking.trackEvent({
                    action_type: DeprecatedAnalyticsSchema.ActionType.Click,
                    contextModule: ContextModule.currentShowsRail,
                    contextPageOwnerId,
                    contextPageOwnerSlug,
                    contextPageOwnerType,
                    destination_path: show.href,
                    destinationPageOwnerId: show.internalID,
                    destinationPageOwnerSlug: show.slug,
                    destinationPageOwnerType: OwnerType.show,
                    horizontalSlidePosition: index + 1,
                    subject: "showCarouselSlide",
                    type: "thumbnail",
                  })
                }}
              />
            )
          })
        }}
      />
    </Box>
  )
}

export const ArtistCurrentShowsRailFragmentContainer = createFragmentContainer(
  ArtistCurrentShowsRail,
  {
    artist: graphql`
      fragment ArtistCurrentShowsRail_artist on Artist {
        internalID
        name
        slug
        href
        showsConnection(first: 12, sort: END_AT_ASC, status: "running") {
          edges {
            node {
              ...CellShow_show
              internalID
              slug
              href
            }
          }
        }
      }
    `,
  },
)

const PLACEHOLDER = (
  <Skeleton>
    <Rail
      title="Shows"
      viewAllLabel="View All Shows"
      getItems={() => {
        return [...new Array(12)].map((_, i) => {
          return <CellShowPlaceholder key={i} />
        })
      }}
    />
  </Skeleton>
)

export const ArtistCurrentShowsRailQueryRenderer: React.FC<
  React.PropsWithChildren<{
    id: string
  }>
> = ({ id }) => {
  return (
    <SystemQueryRenderer<ArtistCurrentShowsRailQuery>
      lazyLoad
      variables={{ id }}
      placeholder={PLACEHOLDER}
      query={graphql`
        query ArtistCurrentShowsRailQuery($id: String!) {
          artist(id: $id) {
            ...ArtistCurrentShowsRail_artist
          }
        }
      `}
      render={({ error, props }) => {
        if (error) {
          console.error(error)
          return null
        }

        if (!props || !props.artist) {
          return PLACEHOLDER
        }

        return <ArtistCurrentShowsRailFragmentContainer artist={props.artist} />
      }}
    />
  )
}
