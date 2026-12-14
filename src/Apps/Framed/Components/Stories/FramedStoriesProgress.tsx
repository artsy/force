import { Box, Flex } from "@artsy/palette"
import { FRAMED_STORY_SLIDE_DURATION } from "Apps/Framed/hooks/useFramedStoryNavigation"
import type * as React from "react"
import styled, { keyframes } from "styled-components"

export type FramedStoriesControlsColor = "mono0" | "mono100"

interface FramedStoriesProgressProps {
  count: number
  /** White on dark slides, black on light ones */
  color: FramedStoriesControlsColor
  index: number
  isPaused: boolean
  /** The last slide doesn't advance, so its bar shows as full */
  isLastStatic: boolean
}

export const FramedStoriesProgress: React.FC<FramedStoriesProgressProps> = ({
  count,
  index,
  isPaused,
  isLastStatic,
  color,
}) => {
  const track =
    color === "mono0" ? "rgba(255, 255, 255, 0.35)" : "rgba(0, 0, 0, 0.18)"

  return (
    <Flex gap="4px" width="100%" aria-hidden="true">
      {Array.from({ length: count }).map((_, position) => {
        return (
          <Box
            // Bars are positional and never reorder
            key={position}
            data-testid="framed-stories-progress-bar"
            flex={1}
            height="2px"
            bg={track}
            overflow="hidden"
          >
            {getBar({ position, index, isPaused, isLastStatic, count, color })}
          </Box>
        )
      })}
    </Flex>
  )
}

interface GetBarParams {
  color: FramedStoriesControlsColor
  position: number
  index: number
  isPaused: boolean
  isLastStatic: boolean
  count: number
}

const getBar = ({
  position,
  index,
  isPaused,
  isLastStatic,
  count,
  color,
}: GetBarParams) => {
  if (position > index) return null

  const isFull = position < index || (isLastStatic && position === count - 1)
  if (isFull) {
    return <Box height="100%" bg={color} />
  }

  // Keyed by index so the fill restarts on every slide
  return <Fill key={index} $isPaused={isPaused} $color={color} />
}

const fill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`

const Fill = styled.div<{
  $isPaused: boolean
  $color: FramedStoriesControlsColor
}>`
  height: 100%;
  background: ${({ $color }) => ($color === "mono0" ? "white" : "black")};
  transform-origin: left;
  animation: ${fill} ${FRAMED_STORY_SLIDE_DURATION}ms linear forwards;
  animation-play-state: ${({ $isPaused }) => ($isPaused ? "paused" : "running")};
`
