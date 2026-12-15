import { Join, Spacer } from "@artsy/palette"
import { MyBidsQueryRenderer } from "Apps/Auctions/Components/MyBids/MyBids"
import { HomeAuctionLotsTabBar } from "Apps/Home/Components/HomeAuctionLotsTabBar"
import { HomeNewWorksFromGalleriesYouFollowRailQueryRenderer } from "Apps/Home/Components/HomeNewWorksFromGalleriesYouFollowRail"
import { ArtworkGridContextProvider } from "Components/ArtworkGrid/ArtworkGridContext"
import { ImpressionDedupeProvider } from "Components/RailImpression/ImpressionDedupeContext"
import { FlashBannerQueryRenderer } from "Components/FlashBanner"
import type { HomeApp_featuredEventsOrderedSet$data } from "__generated__/HomeApp_featuredEventsOrderedSet.graphql"
import type { HomeApp_heroUnitsConnection$data } from "__generated__/HomeApp_heroUnitsConnection.graphql"
import type { HomeApp_me$data } from "__generated__/HomeApp_me.graphql"
import type * as React from "react"
import { createFragmentContainer, graphql } from "react-relay"
import { HomeCurrentFairsQueryRenderer } from "./Components/HomeCurrentFairs"
import { HomeEmergingPicksArtworksRailQueryRenderer } from "./Components/HomeEmergingPicksArtworksRail"
import { HomeFeaturedEventsRailFragmentContainer } from "./Components/HomeFeaturedEventsRail"
import { HomeFeaturedGalleriesRailQueryRenderer } from "./Components/HomeFeaturedGalleriesRail"
import { HomeFeaturedMarketNewsQueryRenderer } from "./Components/HomeFeaturedMarketNews"
import { HomeFeaturedShowsRailQueryRenderer } from "./Components/HomeFeaturedShowsRail"
import { HomeHeroUnitsFragmentContainer } from "./Components/HomeHeroUnits"
import { HomeMeta } from "./Components/HomeMeta"
import { HomeStructuredData } from "./Components/HomeStructuredData"
import { HomeTrendingArtistsRailQueryRenderer } from "./Components/HomeTrendingArtistsRail"
import { HomeWorksForYouTabBar } from "./Components/HomeWorksForYouTabBar"
import { HomeRecommendedArtistsRailQueryRenderer } from "Apps/Home/Components/HomeRecommendedArtistsRail"
import { HomeArtworkRecommendationsRailQueryRenderer } from "Apps/Home/Components/HomeArtworkRecommendationsRail"
import { HomeBasedOnYourRecentSavesRailQueryRenderer } from "Apps/Home/Components/HomeBasedOnYourRecentSavesRail"
import { HOME_RAIL_POSITION_Y } from "Apps/Home/homeRailPositionY"

interface HomeAppProps {
  featuredEventsOrderedSet: HomeApp_featuredEventsOrderedSet$data | null
  heroUnitsConnection: HomeApp_heroUnitsConnection$data
  /** Only asked for while “Your 2026, Framed” is promoted */
  me?: HomeApp_me$data | null
}

export const HomeApp: React.FC<React.PropsWithChildren<HomeAppProps>> = ({
  featuredEventsOrderedSet,
  heroUnitsConnection,
  me,
}) => {
  return (
    <ImpressionDedupeProvider>
      <HomeMeta />

      <HomeStructuredData />

      <FlashBannerQueryRenderer />

      <Spacer y={[2, 0]} />

      <HomeHeroUnitsFragmentContainer
        heroUnits={heroUnitsConnection}
        hasFramed={!!me?.framed}
        railPositionY={HOME_RAIL_POSITION_Y.hero}
      />

      <Spacer y={[4, 6]} />
      <ArtworkGridContextProvider>
        <Join separator={<Spacer y={[6, 12]} />}>
          {featuredEventsOrderedSet && (
            <>
              <HomeFeaturedEventsRailFragmentContainer
                orderedSet={featuredEventsOrderedSet}
                railPositionY={HOME_RAIL_POSITION_Y.featured}
              />
            </>
          )}

          <MyBidsQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.myActiveBids}
          />

          <HomeWorksForYouTabBar
            railPositionY={HOME_RAIL_POSITION_Y.worksForYou}
          />

          <HomeArtworkRecommendationsRailQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.artworkRecommendations}
          />

          <HomeBasedOnYourRecentSavesRailQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.basedOnYourRecentSaves}
          />

          <ArtworkGridContextProvider hideSignals>
            <HomeEmergingPicksArtworksRailQueryRenderer
              railPositionY={HOME_RAIL_POSITION_Y.curatorsPicksEmerging}
            />
          </ArtworkGridContextProvider>

          <HomeFeaturedMarketNewsQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.editorial}
          />

          <HomeAuctionLotsTabBar
            railPositionY={HOME_RAIL_POSITION_Y.auctionLots}
          />

          <HomeFeaturedShowsRailQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.featuredShows}
          />

          <HomeCurrentFairsQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.currentFairs}
          />

          <HomeFeaturedGalleriesRailQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.featuredGalleries}
          />

          <HomeNewWorksFromGalleriesYouFollowRailQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.newWorksFromGalleriesYouFollow}
          />

          <HomeRecommendedArtistsRailQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.recommendedArtists}
          />

          <HomeTrendingArtistsRailQueryRenderer
            railPositionY={HOME_RAIL_POSITION_Y.trendingArtists}
          />
        </Join>
      </ArtworkGridContextProvider>
    </ImpressionDedupeProvider>
  )
}

export const HomeAppFragmentContainer = createFragmentContainer(HomeApp, {
  featuredEventsOrderedSet: graphql`
    fragment HomeApp_featuredEventsOrderedSet on OrderedSet {
      ...HomeFeaturedEventsRail_orderedSet
    }
  `,
  heroUnitsConnection: graphql`
    fragment HomeApp_heroUnitsConnection on HeroUnitConnection {
      ...HomeHeroUnits_heroUnits
    }
  `,
  me: graphql`
    fragment HomeApp_me on Me {
      # Null for users outside the 2026 audience
      framed(year: 2026) {
        year
      }
    }
  `,
})
