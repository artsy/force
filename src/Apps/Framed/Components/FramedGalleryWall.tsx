import { Box, Flex, Join, Separator, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import { FramedTextLink } from "Apps/Framed/Components/FramedTextLink"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import {
  FRAMED_COLORS,
  SECTION_GAP,
  SECTION_PADDING,
} from "Apps/Framed/Utils/framedConstants"
import type {
  FramedArtwork,
  FramedGalleryWall as FramedGalleryWallData,
} from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedGalleryWallProps {
  galleryWall: FramedGalleryWallData
  topMedium: string
}

export const FramedGalleryWall: React.FC<FramedGalleryWallProps> = ({
  galleryWall,
  topMedium,
}) => {
  const entries = [
    {
      leadIn: "Where it started:",
      rest: "an early discovery",
      artwork: galleryWall.firstDiscovery,
    },
    {
      leadIn: "The newest addition:",
      rest: "your latest discovery",
      artwork: galleryWall.newestAddition,
    },
    {
      leadIn: "The centerpiece:",
      rest: "the work you kept coming back to",
      artwork: galleryWall.centerpiece,
    },
    {
      leadIn: "The common thread:",
      rest: `your most-saved medium was ${topMedium}`,
      artwork: galleryWall.commonThread,
    },
  ]

  return (
    <FramedBand
      band={FRAMED_COLORS.galleryWall}
      gap={SECTION_GAP}
      {...SECTION_PADDING}
    >
      <Flex
        flexDirection="column"
        alignItems="center"
        gap={2}
        textAlign="center"
      >
        <Text as="h2" variant={["lg-display", "xl"]}>
          Your 2026 Gallery Wall
        </Text>
        <Text variant="sm" maxWidth={440}>
          If your year were a gallery wall, this is what would be on it.
        </Text>
      </Flex>

      <Join separator={<Separator borderColor="mono10" />}>
        {entries.map(entry => {
          return (
            <FramedGalleryWallEntry
              key={entry.leadIn}
              leadIn={entry.leadIn}
              rest={entry.rest}
              artwork={entry.artwork}
            />
          )
        })}
      </Join>

      <Text variant={["md", "lg-display"]} textAlign="center">
        Your wall is coming together.
        <br />
        What’s next?
      </Text>
    </FramedBand>
  )
}

interface FramedGalleryWallEntryProps {
  leadIn: string
  rest: string
  artwork: FramedArtwork
}

const FramedGalleryWallEntry: React.FC<FramedGalleryWallEntryProps> = ({
  leadIn,
  rest,
  artwork,
}) => {
  const { title, date, artistNames, saleMessage, href, image } = artwork

  return (
    <Flex
      flexDirection="column"
      gap={2}
      data-testid="framed-gallery-wall-entry"
    >
      <Text variant={["md", "lg-display"]}>
        <Box as="span" color="blue100">
          {leadIn}
        </Box>{" "}
        {rest}
      </Text>

      <Flex
        flexDirection={["column", "row"]}
        alignItems={["flex-start", "center"]}
        gap={2}
      >
        <FramedImageBox
          image={image}
          alt={framedAlt(artwork)}
          crop={{ width: 200, height: 240 }}
          width={["100%", 200]}
          height={[280, 240]}
        />

        <Box>
          <Text variant="sm">{artistNames}</Text>
          <Text variant="sm" color="mono60">
            <i>{title}</i>
            {date ? `, ${date}` : ""}
          </Text>
          {saleMessage && <Text variant="sm">{saleMessage}</Text>}
          <Box mt={1}>
            <FramedTextLink to={href}>View the work</FramedTextLink>
          </Box>
        </Box>
      </Flex>
    </Flex>
  )
}
