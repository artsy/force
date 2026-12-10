import { FullBleed } from "@artsy/palette"
import { FramedClosing } from "Apps/Framed/Components/FramedClosing"
import { FramedFooter } from "Apps/Framed/Components/FramedFooter"
import { FramedGalleryWall } from "Apps/Framed/Components/FramedGalleryWall"
import { FramedHero } from "Apps/Framed/Components/FramedHero"
import { FramedNextYear } from "Apps/Framed/Components/FramedNextYear"
import { FramedRoster } from "Apps/Framed/Components/FramedRoster"
import { FramedStats } from "Apps/Framed/Components/FramedStats"
import { framed2026 } from "Apps/Framed/framedFixture"
import type { FramedFixture } from "Apps/Framed/framedTypes"
import { MetaTags } from "Components/MetaTags"
import type * as React from "react"

interface FramedAppProps {
  data?: FramedFixture
}

export const FramedApp: React.FC<FramedAppProps> = ({ data = framed2026 }) => {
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
          topArtist={topArtist.artist}
          featureArtwork={topArtist.featureArtwork}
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
