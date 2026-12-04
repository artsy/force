import { Box, CSSGrid, Flex, Text } from "@artsy/palette"
import { FRAMED_COLORS, FramedBand } from "Apps/Framed/Components/FramedShared"
import type { FramedUser } from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedStatsProps {
  user: FramedUser
}

export const FramedStats: React.FC<FramedStatsProps> = ({ user }) => {
  const stats = [
    {
      value: user.artworksViewed.toLocaleString("en-US"),
      label: "artworks viewed, and counting",
    },
    {
      value: user.artistsCaught.toLocaleString("en-US"),
      label: "artists caught your eye",
    },
    {
      value: user.daysWithArt.toLocaleString("en-US"),
      label: "days spent with art",
    },
    { value: user.busiestMonth, label: "was your busiest month", isWord: true },
  ]

  return (
    <FramedBand band={FRAMED_COLORS.stats} gap={4} py={4} px={[2, 4]}>
      <CSSGrid
        gridTemplateColumns={["repeat(2, 1fr)", "repeat(4, 1fr)"]}
        gridGap={2}
      >
        {stats.map((stat, index) => {
          // Every column after the first gets a left rule; on mobile (2×2)
          // the 3rd item starts a new row, so it has none.
          const hasRule = index > 0
          const ruleWidth = !hasRule ? 0 : index === 2 ? [0, 1] : 1

          return (
            <Flex
              key={stat.label}
              flexDirection="column"
              gap={1}
              borderLeftStyle="solid"
              borderLeftWidth={ruleWidth}
              borderLeftColor="mono10"
              pl={ruleWidth}
            >
              {/* Keep the 48px line box so the 26px word lines up with numbers */}
              <Text variant="xl" color="blue100">
                {stat.isWord ? (
                  <Text as="span" variant="lg-display">
                    {stat.value}
                  </Text>
                ) : (
                  stat.value
                )}
              </Text>

              <Text variant="xs">{stat.label}</Text>
            </Flex>
          )
        })}
      </CSSGrid>

      <Box>
        <Text variant="sm" textAlign="center">
          Any time spent with art is time well spent. Here’s a closer look at
          the highlights.
        </Text>
      </Box>
    </FramedBand>
  )
}
