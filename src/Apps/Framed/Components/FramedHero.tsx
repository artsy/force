import { Box, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import {
  FRAMED_COLORS,
  FRAMED_FRAME_IMAGE,
} from "Apps/Framed/Utils/framedConstants"
import type { FramedHeroItem, FramedUser } from "Apps/Framed/framedTypes"
import type * as React from "react"

/**
 * The three works, left to right, from the v10 design (a 403px row in a
 * 600px header). `width` is a % of the row, borders included; `ratio` is
 * width / height.
 */
const SLOTS = [
  { width: "23.3%", ratio: "94 / 141", maxSize: [188, 282] },
  { width: "28.3%", ratio: "114 / 143", maxSize: [228, 286] },
  { width: "28.5%", ratio: "1 / 1", maxSize: [230, 230] },
] as const

interface FramedHeroProps {
  user: FramedUser
  items: FramedHeroItem[]
}

/**
 * The header sits inside the ornate frame, which keeps the design's 600 × 658
 * proportions at every width. Spacing is in % of the width so the content
 * scales with the frame and stays centred in it.
 */
export const FramedHero: React.FC<FramedHeroProps> = ({ user, items }) => {
  const greeting = user.firstName ? `Hi ${user.firstName},` : "Hi,"

  return (
    <FramedBand band={FRAMED_COLORS.ink}>
      <Flex
        flexDirection="column"
        alignItems="center"
        width="100%"
        pt="14.3%"
        style={{
          aspectRatio: "600 / 658",
          backgroundImage: `url(${FRAMED_FRAME_IMAGE})`,
          backgroundSize: "100% 100%",
          backgroundRepeat: "no-repeat",
        }}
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

        <Text
          as="h1"
          variant="xxl"
          color="mono0"
          fontWeight="normal"
          textAlign="center"
          mt="4%"
          style={{
            fontSize: "clamp(40px, 13.3vw, 80px)",
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
          }}
        >
          Your 2026
          <br />
          <Box as="span" color={FRAMED_COLORS.sky}>
            Framed
          </Box>
        </Text>

        <Text variant={["xs", "sm"]} color="mono0" textAlign="center" mt="3%">
          {greeting} here’s your year in art.
        </Text>

        <Flex
          width="67%"
          justifyContent="space-between"
          alignItems="center"
          mt="9%"
        >
          {items.slice(0, SLOTS.length).map((item, index) => {
            const slot = SLOTS[index]
            const { key, image, alt, href } = describeItem(item)

            return (
              <Box
                // The same work may fill two slots
                key={`${index}-${key}`}
                width={slot.width}
                flexShrink={0}
                border="4px solid"
                borderColor={FRAMED_COLORS.cream}
              >
                <FramedImageBox
                  image={image}
                  alt={alt}
                  href={href}
                  maxSize={{ width: slot.maxSize[0], height: slot.maxSize[1] }}
                  width="100%"
                  isLazy={false}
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

const describeItem = (item: FramedHeroItem) => {
  if (item.artwork) {
    return {
      key: item.artwork.slug,
      image: item.artwork.image,
      alt: framedAlt(item.artwork),
      href: item.artwork.href,
    }
  }

  return {
    key: item.artist.slug,
    image: item.artist.image,
    alt: `Artwork by ${item.artist.name}`,
    href: item.artist.href,
  }
}
