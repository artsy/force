import { FramedStories } from "Apps/Framed/Components/Stories/FramedStories"
import { toFramedPageData } from "Apps/Framed/Utils/framedPageData"
import { MetaTags } from "Components/MetaTags"
import type { FramedApp_framed$key } from "__generated__/FramedApp_framed.graphql"
import type * as React from "react"
import { graphql, useFragment } from "react-relay"

export interface FramedAppProps {
  framed: FramedApp_framed$key
}

export const FramedApp: React.FC<FramedAppProps> = ({ framed }) => {
  const data = toFramedPageData(useFragment(FRAGMENT, framed))

  return (
    <>
      <MetaTags
        title="Your 2026, Framed | Artsy"
        description="Your year in art on Artsy."
        pathname="/framed/2026"
        blockRobots
      />

      <FramedStories data={data} />
    </>
  )
}

const FRAGMENT = graphql`
  fragment FramedApp_framed on Framed {
    firstName
    topMedium
    hasPersonalRecommendations
    stats {
      artworksViewed
      artistsEngaged
      activeDays
      busiestMonth
    }
    hero {
      artwork {
        ...framedPageData_artwork
      }
      artist {
        ...framedPageData_artist
      }
    }
    topArtist {
      ...framedPageData_artist
    }
    newArtists {
      ...framedPageData_artist
    }
    wall {
      firstDiscovery {
        ...framedPageData_artwork
      }
      newestAddition {
        ...framedPageData_artwork
      }
      centerpiece {
        ...framedPageData_artwork
      }
      commonThread {
        ...framedPageData_artwork
      }
    }
    recommendations {
      ...framedPageData_artwork
    }
  }
`
