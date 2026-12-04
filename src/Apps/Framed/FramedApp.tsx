import { Box, FullBleed } from "@artsy/palette"
import {
  FramedClosing,
  FramedFooter,
} from "Apps/Framed/Components/FramedClosing"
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
  const { user, hero, topArtist, freshDiscoveries, galleryWall } = data

  return (
    <>
      <MetaTags
        title="Your 2026, Framed | Artsy"
        description="Your year in art on Artsy."
        pathname="/framed/2026"
        blockRobots
      />

      {/* Break out of the shell's horizontal padding so the mono5 surround
          and the column run edge to edge on small screens */}
      <FullBleed bg="mono5">
        <Box maxWidth={600} mx="auto" bg="mono0">
          <FramedHero user={user} artworks={hero} />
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
          <FramedNextYear artworks={data.recommendations} />
          <FramedClosing />
          <FramedFooter />
        </Box>
      </FullBleed>
    </>
  )
}
