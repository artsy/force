import { Box, Flex } from "@artsy/palette"
import { FRAMED_STORY_SLIDE_DURATION } from "Apps/Framed/hooks/useFramedStoryNavigation"
import type * as React from "react"
import styled, { keyframes } from "styled-components"

interface FramedStoriesProgressProps {
  count: number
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
}) => {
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
            bg="rgba(255, 255, 255, 0.35)"
            overflow="hidden"
          >
            {getBar({ position, index, isPaused, isLastStatic, count })}
          </Box>
        )
      })}
    </Flex>
  )
}

interface GetBarParams {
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
}: GetBarParams) => {
  if (position > index) return null

  const isFull = position < index || (isLastStatic && position === count - 1)
  if (isFull) {
    return <Box height="100%" bg="mono0" />
  }

  // Keyed by index so the fill restarts on every slide
  return <Fill key={index} $isPaused={isPaused} />
}

const fill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`

const Fill = styled.div<{ $isPaused: boolean }>`
  height: 100%;
  background: white;
  transform-origin: left;
  animation: ${fill} ${FRAMED_STORY_SLIDE_DURATION}ms linear forwards;
  animation-play-state: ${({ $isPaused }) => ($isPaused ? "paused" : "running")};
`
