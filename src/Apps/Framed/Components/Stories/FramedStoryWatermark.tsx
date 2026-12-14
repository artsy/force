import ArtsyMarkIcon from "@artsy/icons/ArtsyMarkIcon"
import { Flex, Text } from "@artsy/palette"
import type * as React from "react"

interface FramedStoryWatermarkProps {
  isDark: boolean
  /** Distance from the slide's bottom edge */
  bottom?: string
}

/** Part of every shared picture, so a post always leads back to Artsy */
export const FramedStoryWatermark: React.FC<FramedStoryWatermarkProps> = ({
  isDark,
  bottom = "40px",
}) => {
  const color = isDark ? "mono0" : "mono100"

  return (
    <Flex
      position="absolute"
      left={0}
      right={0}
      bottom={bottom}
      justifyContent="center"
      alignItems="center"
      gap={1}
    >
      <ArtsyMarkIcon width={20} height={20} fill={color} />
      <Text variant="sm" color={color} style={{ letterSpacing: "1px" }}>
        artsy.net
      </Text>
    </Flex>
  )
}
