import { FramedAppLinks } from "Apps/Framed/Components/FramedAppLinks"
import { FramedLightTheme } from "Apps/Framed/Components/FramedLightTheme"
import { FramedPage } from "Apps/Framed/Components/FramedPage"
import { FramedStories } from "Apps/Framed/Components/Stories/FramedStories"
import { FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import { toFramedPageData } from "Apps/Framed/Utils/framedPageData"
import { MetaTags } from "Components/MetaTags"
import type { FramedApp_framed$key } from "__generated__/FramedApp_framed.graphql"
import type * as React from "react"
import { graphql, useFragment } from "react-relay"

export interface FramedAppProps {
  framed: FramedApp_framed$key
  /** The story slides (/framed/2026/stories) or the scrolling page */
  isStoriesView: boolean
}

export const FramedApp: React.FC<FramedAppProps> = ({
  framed,
  isStoriesView,
}) => {
  const data = toFramedPageData(useFragment(FRAGMENT, framed))

  return (
    <>
      <MetaTags
        title="Your 2026, Framed | Artsy"
        description="Your year in art on Artsy."
        pathname={isStoriesView ? FRAMED_PATHS.stories : FRAMED_PATHS.page}
        blockRobots
      />

      <FramedLightTheme>
        <FramedAppLinks>
          {isStoriesView ? (
            <FramedStories data={data} />
          ) : (
            <FramedPage data={data} />
          )}
        </FramedAppLinks>
      </FramedLightTheme>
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
