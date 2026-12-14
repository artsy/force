import { Box, Flex, Text } from "@artsy/palette"
import { FramedStoryCanvas } from "Apps/Framed/Components/Stories/FramedStoryCanvas"
import { FramedStoryWork } from "Apps/Framed/Components/Stories/FramedStoryWork"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import type { FramedHeroItem, FramedPageData } from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedStoryIntroProps {
  data: FramedPageData
}

export const FramedStoryIntro: React.FC<FramedStoryIntroProps> = ({ data }) => {
  const { user, hero } = data
  const greeting = user.firstName ? `Hi ${user.firstName},` : "Hi,"

  return (
    <FramedStoryCanvas bg={FRAMED_COLORS.ink} isDark>
      <FramedStoryIntroFrame />

      <Box border="1px solid" borderColor="mono0" px={2} py={0.5} mt="50px">
        <Text variant="sm" style={{ letterSpacing: "5px" }}>
          ARTSY
        </Text>
      </Box>

      <Text
        as="h1"
        mt={4}
        fontSize="80px"
        lineHeight="80px"
        style={{ letterSpacing: "-2px" }}
      >
        Your 2026
        <br />
        <Box as="span" color={FRAMED_COLORS.sky}>
          Framed
        </Box>
      </Text>

      <Text variant="md" mt={4}>
        {greeting} here’s your year in art.
      </Text>

      <Flex gap="30px" mt="70px">
        {hero.slice(0, 3).map((item, index) => {
          const { key, ...work } = describeItem(item)

          return (
            <FramedStoryWork
              // The same work may fill two slots
              key={`${index}-${key}`}
              width={120}
              height={180}
              mat={FRAMED_COLORS.cream}
              isDark
              {...work}
            />
          )
        })}
      </Flex>
    </FramedStoryCanvas>
  )
}

/**
 * A thick and a thin sky-blue rule around the intro's content (the ARTSY box
 * down to the work captions). SVG, so it stays crisp in the 1080 × 1920
 * share picture.
 */
const FramedStoryIntroFrame: React.FC = () => {
  const { x, y, width, height, gap } = INTRO_FRAME

  return (
    <svg
      data-testid="framed-story-intro-frame"
      aria-hidden="true"
      width={540}
      height={960}
      viewBox="0 0 540 960"
      style={{ position: "absolute", top: 0, left: 0, pointerEvents: "none" }}
    >
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="none"
        stroke={FRAMED_COLORS.sky}
        strokeWidth={3}
      />
      <rect
        x={x + gap}
        y={y + gap}
        width={width - gap * 2}
        height={height - gap * 2}
        fill="none"
        stroke={FRAMED_COLORS.sky}
        strokeWidth={1}
      />
    </svg>
  )
}

/** In the slide's 540 × 960 space: 40px clear above and below the content */
const INTRO_FRAME = { x: 18, y: 100, width: 504, height: 690, gap: 9 }

const describeItem = (item: FramedHeroItem) => {
  if (item.artwork) {
    const { slug, image, artistNames, title } = item.artwork

    return {
      key: slug,
      image,
      alt: framedAlt(item.artwork),
      artist: artistNames,
      title,
    }
  }

  const { slug, image, name } = item.artist

  return { key: slug, image, alt: `Artwork by ${name}`, artist: name }
}
