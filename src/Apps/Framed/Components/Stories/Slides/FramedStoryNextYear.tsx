import { Box, Button, Flex, Text } from "@artsy/palette"
import { FramedStoryCanvas } from "Apps/Framed/Components/Stories/FramedStoryCanvas"
import { FramedStoryWork } from "Apps/Framed/Components/Stories/FramedStoryWork"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import { getFramedNextYearCopy } from "Apps/Framed/Utils/getFramedNextYearCopy"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"

interface FramedStoryNextYearProps {
  data: FramedPageData
  /** Extra controls under the button, e.g. “Share your year” */
  children?: React.ReactNode
}

export const FramedStoryNextYear: React.FC<FramedStoryNextYearProps> = ({
  data,
  children,
}) => {
  const { recommendations, hasPersonalRecommendations } = data
  const { intro, buttonLabel, buttonHref } = getFramedNextYearCopy(
    hasPersonalRecommendations
  )
  const works = recommendations.slice(0, 3)

  return (
    <FramedStoryCanvas bg={FRAMED_COLORS.cream}>
      <Text fontSize="40px" lineHeight="44px">
        On to 2027
      </Text>

      {works.length > 0 && (
        <>
          <Text variant="md" mt={2} maxWidth={420}>
            {intro}
          </Text>
          <Flex gap="20px" mt={4}>
            {works.map(artwork => {
              return (
                <FramedStoryWork
                  key={artwork.slug}
                  image={artwork.image}
                  alt={framedAlt(artwork)}
                  width={140}
                  height={190}
                  mat="mono0"
                  artist={artwork.artistNames}
                  title={artwork.title}
                />
              )
            })}
          </Flex>
        </>
      )}

      <Box
        mt={4}
        data-framed-share="exclude"
        // The stories view lets taps through the slide; its buttons take them
        style={{ pointerEvents: "auto" }}
      >
        <Flex flexDirection="column" alignItems="center" gap={1}>
          <Button
            // @ts-ignore -- Palette's Button doesn't type polymorphic `as` props
            as={RouterLink}
            to={buttonHref}
            variant="secondaryBlack"
            size="large"
          >
            {buttonLabel}
          </Button>
          {children}
        </Flex>
      </Box>
    </FramedStoryCanvas>
  )
}
