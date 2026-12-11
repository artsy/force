import { FramedPage } from "Apps/Framed/Components/FramedPage"
import { toFramedPageData } from "Apps/Framed/Utils/framedPageData"
import type { FramedApp_framed$key } from "__generated__/FramedApp_framed.graphql"
import type * as React from "react"
import { graphql, useFragment } from "react-relay"

export interface FramedAppProps {
  framed: FramedApp_framed$key
}

export const FramedApp: React.FC<FramedAppProps> = ({ framed }) => {
  const data = useFragment(FRAGMENT, framed)

  return <FramedPage data={toFramedPageData(data)} />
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
