import { Box, Flex, Join, Separator, Text } from "@artsy/palette"
import {
  FRAMED_COLORS,
  FramedImageBox,
  FramedTextLink,
  SECTION_PADDING,
  framedAlt,
} from "Apps/Framed/Components/FramedShared"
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
    <Flex
      as="section"
      flexDirection="column"
      gap={[2, 4]}
      bg={FRAMED_COLORS.galleryWall}
      {...SECTION_PADDING}
    >
      <Box textAlign="center">
        <Text as="h2" variant="xl">
          Your 2026 Gallery Wall
        </Text>
        <Text variant="sm" color="mono60" maxWidth={440} mx="auto" mt={1}>
          If your year were a gallery wall, this is what would be on it.
        </Text>
      </Box>

      <Flex flexDirection="column" gap={[2, 4]}>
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
      </Flex>

      <Text variant="lg-display" textAlign="center">
        Your wall is coming together.
        <br />
        What’s next?
      </Text>
    </Flex>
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
    <Box data-testid="framed-gallery-wall-entry">
      <Text variant="lg-display" mb={2}>
        <Box as="span" color="blue100">
          {leadIn}
        </Box>{" "}
        {rest}
      </Text>

      <Flex flexDirection={["column", "row"]} gap={2}>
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
    </Box>
  )
}
