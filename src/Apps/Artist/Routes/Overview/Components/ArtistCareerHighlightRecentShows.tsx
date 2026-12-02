import { ActionType, type ContextModule, OwnerType } from "@artsy/cohesion"
import { Expandable, Text } from "@artsy/palette"
import { formatList } from "Apps/Artist/Routes/Overview/Components/ArtistCareerHighlight"
import { extractNodes } from "Utils/extractNodes"
import type { ExtractNodeType } from "Utils/typeSupport"
import type {
  ArtistCareerHighlightRecentShows_shows$data,
  ArtistCareerHighlightRecentShows_shows$key,
} from "__generated__/ArtistCareerHighlightRecentShows_shows.graphql"
import { compact, uniq } from "lodash"
import { graphql, useFragment } from "react-relay"
import { useTracking } from "react-tracking"

interface ArtistCareerHighlightRecentShowsProps {
  kind: "soloShows" | "fairBooths"
  shows: ArtistCareerHighlightRecentShows_shows$key
  contextModule: ContextModule
}

export const ArtistCareerHighlightRecentShows: React.FC<
  ArtistCareerHighlightRecentShowsProps
> = ({ kind, shows: showsRef, contextModule }) => {
  const shows = useFragment(FRAGMENT, showsRef)
  const { trackEvent } = useTracking()

  const { subject, label, getEntity } = RECENT_SHOWS[kind]
  const entities = uniq(compact(extractNodes(shows).map(getEntity)))

  if (entities.length === 0) {
    return null
  }

  const handleToggle = (isExpanded: boolean) => {
    trackEvent({
      action: ActionType.toggledAccordion,
      context_module: contextModule,
      context_owner_type: OwnerType.artist,
      subject,
      expand: isExpanded,
    })
  }

  return (
    <Expandable label={label} pb={1} onToggle={handleToggle}>
      <Text variant="sm" color="mono60" pb={1}>
        {formatList(entities)}
      </Text>
    </Expandable>
  )
}

const RECENT_SHOWS: Record<
  ArtistCareerHighlightRecentShowsProps["kind"],
  {
    subject: string
    label: string
    getEntity: (
      show: ExtractNodeType<ArtistCareerHighlightRecentShows_shows$data>,
    ) => string | null | undefined
  }
> = {
  soloShows: {
    subject: "shows",
    label: "Recent solo shows",
    getEntity: show => {
      const venue = show.partner?.name ?? show.name
      if (!venue || !show.startAt) return venue

      return `${venue} (${show.startAt})`
    },
  },
  fairBooths: {
    subject: "fair-presentations",
    label: "Recent art fair presentations",
    getEntity: show => show.fair?.name ?? show.name,
  },
}

const FRAGMENT = graphql`
  fragment ArtistCareerHighlightRecentShows_shows on ShowConnection {
    edges {
      node {
        name
        startAt(format: "YYYY")
        partner {
          ... on ExternalPartner {
            name
          }
          ... on Partner {
            name
          }
        }
        fair {
          name
        }
      }
    }
  }
`
