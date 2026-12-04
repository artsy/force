import ArtsyLogoIcon from "@artsy/icons/ArtsyLogoIcon"
import { Box, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import { FRAMED_COLORS, SECTION_GAP } from "Apps/Framed/Utils/framedConstants"
import type { FramedArtwork, FramedUser } from "Apps/Framed/framedTypes"
import type * as React from "react"

/**
 * Frame specs, left to right, from the v8 · Palette design. `width` is the
 * image width as a % of the mat's content box; `ratio` is width / height.
 */
const FRAMES = [
  { color: "mono0", width: 21, ratio: "21 / 31", crop: [210, 310] },
  { color: "mono100", width: 25, ratio: "25 / 36", crop: [250, 360] },
  { color: "mono0", width: 26, ratio: "1 / 1", crop: [260, 260] },
] as const

interface FramedHeroProps {
  user: FramedUser
  artworks: FramedArtwork[]
}

export const FramedHero: React.FC<FramedHeroProps> = ({ user, artworks }) => {
  return (
    <FramedBand band={FRAMED_COLORS.ink} gap={SECTION_GAP} py={4} px={[2, 4]}>
      <ArtsyLogoIcon
        fill="mono0"
        height={20}
        width={59}
        alignSelf="center"
        aria-label="Artsy"
      />

      <Flex flexDirection="column" gap={2} alignItems="center">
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
      </Flex>

      <Flex
        m={1}
        p={[1, 2]}
        bg={FRAMED_COLORS.yellow}
        style={{ outline: `10px solid ${FRAMED_COLORS.cyan}` }}
        justifyContent="center"
        alignItems="center"
        gap="4%"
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
    </FramedBand>
  )
}
