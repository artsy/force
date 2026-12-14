import { Box, Button, CSSGrid, Text } from "@artsy/palette"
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
}

export const FramedStoryNextYear: React.FC<FramedStoryNextYearProps> = ({
  data,
}) => {
  const { recommendations, hasPersonalRecommendations } = data
  const { intro, buttonLabel, buttonHref } = getFramedNextYearCopy(
    hasPersonalRecommendations
  )
  // Two rows of three
  const works = recommendations.slice(0, 6)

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
          <CSSGrid
            mt={4}
            gridTemplateColumns="repeat(3, 140px)"
            justifyContent="center"
            gridColumnGap="20px"
            gridRowGap="20px"
          >
            {works.map(artwork => {
              return (
                <FramedStoryWork
                  key={artwork.slug}
                  image={artwork.image}
                  alt={framedAlt(artwork)}
                  width={140}
                  height={150}
                  mat="mono0"
                  artist={artwork.artistNames}
                  title={artwork.title}
                />
              )
            })}
          </CSSGrid>
        </>
      )}

      <Box
        mt={4}
        data-framed-share="exclude"
        // The stories view lets taps through the slide; its buttons take them
        style={{ pointerEvents: "auto" }}
      >
        <Button
          // @ts-ignore -- Palette's Button doesn't type polymorphic `as` props
          as={RouterLink}
          to={buttonHref}
          variant="secondaryBlack"
          size="large"
        >
          {buttonLabel}
        </Button>
      </Box>
    </FramedStoryCanvas>
  )
}
