import { Box, CSSGrid, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedCountUp } from "Apps/Framed/Components/FramedCountUp"
import { formatFramedCount } from "Apps/Framed/Utils/formatFramedCount"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import type { FramedUser } from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedStatsProps {
  user: FramedUser
}

export const FramedStats: React.FC<FramedStatsProps> = ({ user }) => {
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
    // A stat the export left blank is dropped rather than shown empty
    const { value } = stat
    return value ? [{ ...stat, value }] : []
  })

  return (
    <FramedBand band={FRAMED_COLORS.cream} gap={4} py={4} px={[2, 4]}>
      <CSSGrid
        // Columns size to their value so a month name at full size fits
        gridTemplateColumns={["repeat(2, auto)", "repeat(4, auto)"]}
        gridGap={2}
      >
        {stats.map((stat, index) => {
          const ruleWidth = getRuleWidth(index)

          return (
            <Flex
              key={stat.label}
              flexDirection="column"
              gap={1}
              borderLeftStyle="solid"
              borderLeftWidth={ruleWidth}
              borderLeftColor={FRAMED_COLORS.sky}
              pl={ruleWidth}
            >
              <Text
                variant="xl"
                color={FRAMED_COLORS.deepBlue}
                style={{ whiteSpace: "nowrap" }}
              >
                <FramedCountUp display={stat.value} />
              </Text>

              <Text variant="xs">{stat.label}</Text>
            </Flex>
          )
        })}
      </CSSGrid>

      <Box>
        <Text variant="sm" textAlign="center">
          Any time spent with art is time well spent.
          <br />
          Take a closer look at the highlights.
        </Text>
      </Box>
    </FramedBand>
  )
}

/**
 * Every column after the first gets a 1px left rule (and matching padding).
 * On mobile (2×2) the 3rd item starts a new row, so it has none there.
 */
const getRuleWidth = (index: number): number | number[] => {
  if (index === 0) return 0
  if (index === 2) return [0, 1]
  return 1
}
