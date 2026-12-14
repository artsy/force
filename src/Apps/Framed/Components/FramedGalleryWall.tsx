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
import {
  getFramedWallAction,
  isFramedArtworkUnavailable,
} from "Apps/Framed/Utils/getFramedArtworkAction"
import type {
  FramedArtwork,
  FramedGalleryWall as FramedGalleryWallData,
} from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedGalleryWallProps {
  galleryWall: FramedGalleryWallData
  topMedium: string | null
}

export const FramedGalleryWall: React.FC<FramedGalleryWallProps> = ({
  galleryWall,
  topMedium,
}) => {
  const entries = [
    {
      leadIn: "Where it started:",
      rest: <>an early discovery</>,
      artwork: galleryWall.firstDiscovery,
    },
    {
      leadIn: "The newest addition:",
      rest: <>your latest find</>,
      artwork: galleryWall.newestAddition,
    },
    {
      leadIn: "The centerpiece:",
      rest: <>the work you kept coming back to</>,
      artwork: galleryWall.centerpiece,
    },
    {
      leadIn: "The common thread:",
      rest: topMedium ? (
        <>
          your most-saved medium was{" "}
          <Box as="span" color={FRAMED_COLORS.medium}>
            {topMedium}
          </Box>
          .
        </>
      ) : (
        <>a work in your most-saved medium</>
      ),
      artwork: galleryWall.commonThread,
    },
  ].flatMap(entry => {
    // A blank slot is skipped, so the wall can show fewer than four works
    const { artwork } = entry
    return artwork ? [{ ...entry, artwork }] : []
  })

  return (
    <FramedBand
      band={FRAMED_COLORS.cream}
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

      <Join separator={<Separator borderColor={FRAMED_COLORS.paleBlue} />}>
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
  rest: React.ReactNode
  artwork: FramedArtwork
}

const FramedGalleryWallEntry: React.FC<FramedGalleryWallEntryProps> = ({
  leadIn,
  rest,
  artwork,
}) => {
  const { title, date, artistNames, partner, saleMessage, href, image } =
    artwork
  const isUnavailable = isFramedArtworkUnavailable(artwork)

  return (
    <Flex
      flexDirection="column"
      gap={2}
      data-testid="framed-gallery-wall-entry"
    >
      <Text variant={["md", "lg-display"]}>
        <Box as="span" color={FRAMED_COLORS.deepBlue}>
          {leadIn}
        </Box>{" "}
        {rest}
      </Text>

      <Flex
        flexDirection={["column", "row"]}
        alignItems={["flex-start", "center"]}
        gap={2}
      >
        <Box bg="mono0" p="12px" flexShrink={0} width={["100%", 208]}>
          <FramedImageBox
            image={image}
            alt={framedAlt(artwork)}
            href={href}
            maxSize={{ width: 576, height: 280 }}
            width="100%"
            height={[280, 212]}
          />
        </Box>

        <Box>
          <Text variant="sm">{artistNames}</Text>
          <Text variant="sm" color="mono60">
            <i>{title}</i>
            {date ? `, ${date}` : ""}
          </Text>
          {partner && (
            <Text variant="xs" color="mono60">
              {partner.name}
            </Text>
          )}
          {saleMessage && !isUnavailable && (
            <Text variant="xs" color="mono60">
              {saleMessage}
            </Text>
          )}
          <Box mt={1}>
            <FramedTextLink to={href}>
              {getFramedWallAction(artwork)}
            </FramedTextLink>
          </Box>
        </Box>
      </Flex>
    </Flex>
  )
}
