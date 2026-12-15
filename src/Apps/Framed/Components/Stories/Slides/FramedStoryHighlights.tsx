import { Box, Flex, Text } from "@artsy/palette"
import { FramedCountUp } from "Apps/Framed/Components/FramedCountUp"
import { useFramedStoryCapture } from "Apps/Framed/Components/Stories/FramedStoryCaptureContext"
import { FramedStoryCanvas } from "Apps/Framed/Components/Stories/FramedStoryCanvas"
import { formatFramedCount } from "Apps/Framed/Utils/formatFramedCount"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedStoryHighlightsProps {
  data: FramedPageData
}

export const FramedStoryHighlights: React.FC<FramedStoryHighlightsProps> = ({
  data,
}) => {
  const { user } = data
  const { isCapturing } = useFramedStoryCapture()

  const stats = [
    {
      value: formatFramedCount({ count: user.artworksViewed, floor: 10 }),
      label: "artworks viewed, and counting",
    },
    {
      value: formatFramedCount({ count: user.artistsCaught, floor: 10 }),
      label: "artists caught your eye",
    },
    {
      value: formatFramedCount({ count: user.daysWithArt, floor: 30 }),
      label: "days spent with art",
    },
    { value: user.busiestMonth, label: "was your busiest month" },
  ].flatMap(stat => {
    const { value } = stat
    return value ? [{ ...stat, value }] : []
  })

  return (
    <FramedStoryCanvas bg={FRAMED_COLORS.cream}>
      <Text fontSize="36px" lineHeight="40px" mt={1}>
        Take a Closer Look
        <br />
        at the Highlights
      </Text>

      <Flex flexDirection="column" alignItems="center" mt={2} width={300}>
        {stats.map(stat => {
          return (
            <Box
              key={stat.label}
              width="100%"
              borderTop="1px solid"
              borderColor={FRAMED_COLORS.sky}
              py={2}
            >
              <Text
                fontSize="72px"
                lineHeight="76px"
                color={FRAMED_COLORS.deepBlue}
                style={{ letterSpacing: "-2px", whiteSpace: "nowrap" }}
              >
                {/* A picture taken mid-count would show the wrong number */}
                {isCapturing ? (
                  stat.value
                ) : (
                  <FramedCountUp display={stat.value} />
                )}
              </Text>
              <Text variant="md">{stat.label}</Text>
            </Box>
          )
        })}
      </Flex>
    </FramedStoryCanvas>
  )
}
