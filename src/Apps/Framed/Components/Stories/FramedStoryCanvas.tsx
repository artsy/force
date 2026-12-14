import { Box, Flex } from "@artsy/palette"
import { FramedStoryWatermark } from "Apps/Framed/Components/Stories/FramedStoryWatermark"
import {
  FRAMED_STORY_HEIGHT,
  FRAMED_STORY_WIDTH,
} from "Apps/Framed/Components/Stories/FramedStoryFrame"
import type * as React from "react"

export interface FramedStoryCanvasProps {
  bg: string
  /** Light text and watermark on dark slides */
  isDark?: boolean
  children: React.ReactNode
}

/** A slide's 540 × 960 background, content column and watermark */
export const FramedStoryCanvas: React.FC<FramedStoryCanvasProps> = ({
  bg,
  isDark = false,
  children,
}) => {
  return (
    <Box
      position="relative"
      width={FRAMED_STORY_WIDTH}
      height={FRAMED_STORY_HEIGHT}
      overflow="hidden"
      bg={bg}
      color={isDark ? "mono0" : "mono100"}
    >
      <Flex
        flexDirection="column"
        alignItems="center"
        height="100%"
        px={4}
        pt="90px"
        pb="100px"
        textAlign="center"
      >
        {children}
      </Flex>
      <FramedStoryWatermark isDark={isDark} />
    </Box>
  )
}
