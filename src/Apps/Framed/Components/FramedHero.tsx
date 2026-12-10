import { Box, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import {
  FRAMED_COLORS,
  FRAMED_FRAME_IMAGES,
} from "Apps/Framed/Utils/framedConstants"
import type { FramedHeroItem, FramedUser } from "Apps/Framed/framedTypes"
import type * as React from "react"

/**
 * The three works, left to right, from the v10 design. `width` is the image
 * width as a % of the row; `ratio` is width / height.
 */
const SLOTS = [
  { width: 23, ratio: "94 / 141", crop: [188, 282] },
  { width: 28, ratio: "114 / 143", crop: [228, 286] },
  { width: 28, ratio: "1 / 1", crop: [230, 230] },
] as const

interface FramedHeroProps {
  user: FramedUser
  items: FramedHeroItem[]
}

export const FramedHero: React.FC<FramedHeroProps> = ({ user, items }) => {
  return (
    <FramedBand band={FRAMED_COLORS.ink} px={[1, 0]} pt={[1, 0]}>
      <Flex
        flexDirection="column"
        alignItems="center"
        gap={[2, 4]}
        px={[2, 6]}
        py={[4, 6]}
        style={frameStyle(FRAMED_FRAME_IMAGES.header, 4)}
      >
        <Box border="1.5px solid" borderColor="mono0" px={2} py={0.5}>
          <Text
            variant="sm-display"
            color="mono0"
            fontWeight="bold"
            style={{ letterSpacing: "4px" }}
          >
            ARTSY
          </Text>
        </Box>

        <Flex flexDirection="column" alignItems="center" gap={[1, 2]}>
          <Text
            as="h1"
            variant={["xl", "xxl"]}
            color="mono0"
            fontWeight="normal"
            textAlign="center"
          >
            Your 2026
            <br />
            <Box as="span" color={FRAMED_COLORS.sky}>
              Framed
            </Box>
          </Text>

          <Text variant={["xs", "sm"]} color="mono0" textAlign="center">
            Hi {user.firstName}, here’s your year in art.
          </Text>
        </Flex>

        <Flex
          width="100%"
          maxWidth={424}
          justifyContent="center"
          alignItems="center"
          gap="8%"
          px={[2, 4]}
          py={[2, 4]}
          style={frameStyle(FRAMED_FRAME_IMAGES.works, 3)}
        >
          {items.slice(0, SLOTS.length).map((item, index) => {
            const slot = SLOTS[index]
            const { key, image, alt } = describeItem(item)

            return (
              <Box
                key={key}
                width={`${slot.width}%`}
                flexShrink={0}
                border="4px solid"
                borderColor={FRAMED_COLORS.cream}
              >
                <FramedImageBox
                  image={image}
                  alt={alt}
                  crop={{ width: slot.crop[0], height: slot.crop[1] }}
                  width="100%"
                  style={{ aspectRatio: slot.ratio }}
                />
              </Box>
            )
          })}
        </Flex>
      </Flex>
    </FramedBand>
  )
}

/**
 * The decorative frame image when it has been uploaded, otherwise a plain
 * double sky-blue rule in its place.
 */
const frameStyle = (
  imageUrl: string | null,
  ruleWidth: number
): React.CSSProperties => {
  if (imageUrl) {
    return {
      backgroundImage: `url(${imageUrl})`,
      backgroundSize: "100% 100%",
      backgroundRepeat: "no-repeat",
    }
  }

  return { border: `${ruleWidth}px double ${FRAMED_COLORS.sky}` }
}

const describeItem = (item: FramedHeroItem) => {
  if (item.artwork) {
    return {
      key: item.artwork.slug,
      image: item.artwork.image,
      alt: framedAlt(item.artwork),
    }
  }

  return {
    key: item.artist.slug,
    image: item.artist.image,
    alt: `Artwork by ${item.artist.name}`,
  }
}
