import { Box, Text } from "@artsy/palette"
import { FramedStoryCanvas } from "Apps/Framed/Components/Stories/FramedStoryCanvas"
import { FramedStoryWork } from "Apps/Framed/Components/Stories/FramedStoryWork"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedStoryTopArtistProps {
  data: FramedPageData
}

export const FramedStoryTopArtist: React.FC<FramedStoryTopArtistProps> = ({
  data,
}) => {
  const { topArtist } = data
  if (!topArtist) return null

  const { artist, featureArtwork } = topArtist
  const name = getDisplayName(artist.name)
  const alt = featureArtwork
    ? framedAlt(featureArtwork)
    : `Artwork by ${artist.name}`

  return (
    <FramedStoryCanvas bg={FRAMED_COLORS.ink} isDark hasOrnateFrame>
      <Text fontSize="32px" lineHeight="40px">
        Your Top Artist
        <br />
        of 2026
      </Text>

      <Box mt={4}>
        <FramedStoryWork
          image={featureArtwork?.image ?? artist.image}
          alt={alt}
          width={260}
          height={330}
          mat={FRAMED_COLORS.cream}
        />
      </Box>

      <Text
        mt={4}
        fontSize={`${getNameSize(name)}px`}
        lineHeight={1.1}
        color={FRAMED_COLORS.sky}
        style={{ letterSpacing: "-2px" }}
      >
        {name}
      </Text>
      {artist.nationality && <Text variant="md">{artist.nationality}</Text>}
      <Text variant="md" color="mono30" mt={2} maxWidth={360}>
        The one you returned to again and again
      </Text>
    </FramedStoryCanvas>
  )
}

/** “Mirinda Kanemitsu (Mirinda 金光)” reads as “Mirinda Kanemitsu” here */
const getDisplayName = (name: string): string => {
  return name.replace(/\s*\([^)]*\)\s*$/, "").trim() || name
}

/**
 * Smaller type for longer names, so a name stays clear of the watermark at
 * the bottom of the slide
 */
const getNameSize = (name: string): number => {
  if (name.length <= 10) return 80
  if (name.length <= 14) return 64
  return 48
}
