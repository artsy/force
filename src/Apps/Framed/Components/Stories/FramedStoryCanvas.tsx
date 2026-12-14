import { Box, Flex } from "@artsy/palette"
import { FramedStoryOrnateFrame } from "Apps/Framed/Components/Stories/FramedStoryOrnateFrame"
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
  /** Draws the nocturne frame around the slide's edge */
  hasOrnateFrame?: boolean
  children: React.ReactNode
}

/** A slide's 540 × 960 background, content column and watermark */
export const FramedStoryCanvas: React.FC<FramedStoryCanvasProps> = ({
  bg,
  isDark = false,
  hasOrnateFrame = false,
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
        data-testid="framed-story-content"
        flexDirection="column"
        alignItems="center"
        height="100%"
        px={4}
        // Leaves room below the frame's top border, not just its ornament
        pt={hasOrnateFrame ? "130px" : "90px"}
        pb="100px"
        textAlign="center"
      >
        {children}
      </Flex>
      {hasOrnateFrame && <FramedStoryOrnateFrame />}
      <FramedStoryWatermark
        isDark={isDark}
        // Sits in the band below the frame, level with the buttons above it
        bottom={hasOrnateFrame ? "13px" : "40px"}
      />
    </Box>
  )
}
