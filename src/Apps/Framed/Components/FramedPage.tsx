import { FullBleed } from "@artsy/palette"
import { FramedClosing } from "Apps/Framed/Components/FramedClosing"
import { FramedFooter } from "Apps/Framed/Components/FramedFooter"
import { FramedGalleryWall } from "Apps/Framed/Components/FramedGalleryWall"
import { FramedHero } from "Apps/Framed/Components/FramedHero"
import { FramedNextYear } from "Apps/Framed/Components/FramedNextYear"
import { FramedRoster } from "Apps/Framed/Components/FramedRoster"
import { FramedStats } from "Apps/Framed/Components/FramedStats"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import { MetaTags } from "Components/MetaTags"
import type * as React from "react"

export interface FramedPageProps {
  data: FramedPageData
}

/** The whole page, from plain data; `FramedApp` feeds it from Metaphysics */
export const FramedPage: React.FC<FramedPageProps> = ({ data }) => {
  const {
    user,
    hero,
    topArtist,
    freshDiscoveries,
    galleryWall,
    recommendations,
    hasPersonalRecommendations,
  } = data

  return (
    <>
      <MetaTags
        title="Your 2026, Framed | Artsy"
        description="Your year in art on Artsy."
        pathname="/framed/2026"
        blockRobots
      />

      {/* Break out of the shell's horizontal padding: each section's
          background runs edge to edge around a centred 600px column */}
      <FullBleed>
        <FramedHero user={user} items={hero} />
        <FramedStats user={user} />
        <FramedRoster
          topArtist={topArtist?.artist ?? null}
          featureArtwork={topArtist?.featureArtwork ?? null}
          freshDiscoveries={freshDiscoveries}
        />
        <FramedGalleryWall
          galleryWall={galleryWall}
          topMedium={user.topMedium}
        />
        <FramedNextYear
          artworks={recommendations}
          hasPersonalRecommendations={hasPersonalRecommendations}
        />
        <FramedClosing />
        <FramedFooter />
      </FullBleed>
    </>
  )
}
