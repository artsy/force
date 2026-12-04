import ArtsyLogoIcon from "@artsy/icons/ArtsyLogoIcon"
import { Box, Flex, Text } from "@artsy/palette"
import {
  FRAMED_COLORS,
  FramedImageBox,
  framedAlt,
} from "Apps/Framed/Components/FramedShared"
import type { FramedArtwork, FramedUser } from "Apps/Framed/framedTypes"
import type * as React from "react"

/**
 * Frame specs, left to right. `width` is the image width as a % of the mat's
 * content box (the spec's 16%, 19% and 20% of the column, scaled up by the
 * mat's ~1.115 margin + padding ratio). `ratio` is width / height.
 */
const FRAMES = [
  { color: "mono0", width: 17.8, ratio: "16 / 24", crop: [160, 240] },
  { color: "mono100", width: 21.2, ratio: "19 / 28", crop: [190, 280] },
  { color: "mono0", width: 22.3, ratio: "1 / 1", crop: [200, 200] },
] as const

interface FramedHeroProps {
  user: FramedUser
  artworks: FramedArtwork[]
}

export const FramedHero: React.FC<FramedHeroProps> = ({ user, artworks }) => {
  return (
    <Flex
      as="section"
      flexDirection="column"
      alignItems="center"
      gap={[2, 4]}
      bg={FRAMED_COLORS.ink}
      py={4}
      px={[2, 4]}
    >
      <ArtsyLogoIcon fill="mono0" height={20} width={59} aria-label="Artsy" />

      <Text
        as="h1"
        variant={["xl", "xxl"]}
        color="mono0"
        fontWeight="normal"
        textAlign="center"
      >
        Your 2026,
        <br />
        <Box as="span" color={FRAMED_COLORS.cyan}>
          Framed
        </Box>
      </Text>

      <Text variant={["sm", "md"]} color="mono0" textAlign="center">
        Hi {user.firstName}, here’s your year in art.
      </Text>

      <Flex
        width="calc(100% - 20px)"
        m={1}
        p={[1, 2]}
        bg={FRAMED_COLORS.yellow}
        style={{ outline: `10px solid ${FRAMED_COLORS.cyan}` }}
        justifyContent="center"
        alignItems="center"
        gap={[1, 2]}
      >
        {artworks.slice(0, FRAMES.length).map((artwork, index) => {
          const frame = FRAMES[index]

          return (
            <Box
              key={artwork.slug}
              bg={frame.color}
              p={["5px", 1]}
              width={[
                `calc(${frame.width}% + 10px)`,
                `calc(${frame.width}% + 20px)`,
              ]}
              flexShrink={0}
            >
              <FramedImageBox
                image={artwork.image}
                alt={framedAlt(artwork)}
                crop={{ width: frame.crop[0], height: frame.crop[1] }}
                width="100%"
                style={{ aspectRatio: frame.ratio }}
              />
            </Box>
          )
        })}
      </Flex>
    </Flex>
  )
}
