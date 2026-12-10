import { Box, Button, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import { FramedTextLink } from "Apps/Framed/Components/FramedTextLink"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import {
  FRAMED_LINKS,
  SECTION_GAP,
  SECTION_PADDING,
} from "Apps/Framed/Utils/framedConstants"
import {
  getFramedRecommendationAction,
  isFramedArtworkUnavailable,
} from "Apps/Framed/Utils/getFramedArtworkAction"
import type { FramedArtwork } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"

interface FramedNextYearProps {
  artworks: FramedArtwork[]
  /** False when every work is back-filled from the Most Loved collection */
  hasPersonalRecommendations: boolean
}

export const FramedNextYear: React.FC<FramedNextYearProps> = ({
  artworks,
  hasPersonalRecommendations,
}) => {
  const { intro, buttonLabel, buttonHref } = getCopy(hasPersonalRecommendations)

  return (
    <FramedBand alignItems="center" gap={SECTION_GAP} {...SECTION_PADDING}>
      <Flex
        flexDirection="column"
        alignItems="center"
        gap={2}
        textAlign="center"
      >
        <Text as="h2" variant={["lg-display", "xl"]}>
          On to 2027
        </Text>
        {artworks.length > 0 && (
          <Text variant="sm" maxWidth={472}>
            {intro}
          </Text>
        )}
      </Flex>

      {artworks.length > 0 && (
        <Flex justifyContent="center" gap={[1, 2]} width="100%">
          {artworks.slice(0, 3).map(artwork => {
            return (
              <FramedNextYearArtwork key={artwork.slug} artwork={artwork} />
            )
          })}
        </Flex>
      )}

      <Button
        // @ts-ignore -- Palette's Button doesn't type polymorphic `as` props
        as={RouterLink}
        to={buttonHref}
        variant="secondaryBlack"
        size="large"
      >
        {buttonLabel}
      </Button>
    </FramedBand>
  )
}

const getCopy = (hasPersonalRecommendations: boolean) => {
  if (hasPersonalRecommendations) {
    return {
      intro:
        "We got to know your taste in 2026. Here are a few artworks we think you’ll love to kick off 2027.",
      buttonLabel: "See More for You",
      buttonHref: FRAMED_LINKS.recommendations,
    }
  }

  // TODO: placeholder until the email’s back-filled intro copy is shared
  return {
    intro: "Here are a few of the most loved works on Artsy to kick off 2027.",
    buttonLabel: "See More",
    buttonHref: FRAMED_LINKS.mostLoved,
  }
}

interface FramedNextYearArtworkProps {
  artwork: FramedArtwork
}

const FramedNextYearArtwork: React.FC<FramedNextYearArtworkProps> = ({
  artwork,
}) => {
  const { title, date, artistNames, partner, saleMessage, href, image } =
    artwork
  const isUnavailable = isFramedArtworkUnavailable(artwork)

  return (
    <Flex
      flexDirection="column"
      gap={1}
      width={["calc((100% - 20px) / 3)", "calc((100% - 40px) / 3)"]}
    >
      <FramedImageBox
        image={image}
        alt={framedAlt(artwork)}
        crop={{ width: 168, height: 205 }}
        width="100%"
        height={[130, 205]}
      />

      <Box>
        <Text variant="xs">{artistNames}</Text>
        <Text variant="xs" color="mono60">
          <i>{title}</i>
          {date ? `, ${date}` : ""}
        </Text>
        {partner && (
          <Text variant="xs" color="mono60">
            {partner.name}
          </Text>
        )}
        {saleMessage && !isUnavailable && (
          <Text variant="xs">{saleMessage}</Text>
        )}
        <Box mt={0.5}>
          <FramedTextLink to={href}>
            {getFramedRecommendationAction(artwork)}
          </FramedTextLink>
        </Box>
      </Box>
    </Flex>
  )
}
