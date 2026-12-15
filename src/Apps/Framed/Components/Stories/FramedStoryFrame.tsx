import { Box } from "@artsy/palette"
import { forwardRef, useEffect, useRef, useState } from "react"
import type * as React from "react"

export const FRAMED_STORY_WIDTH = 540
export const FRAMED_STORY_HEIGHT = 960

interface FramedStoryFrameProps {
  children: React.ReactNode
}

/**
 * Lays a slide out at a fixed 540 × 960 and scales it to the width it's
 * given, so the slide on screen and the shared picture are the same layout.
 * The ref points at the 540 × 960 node, which is what gets captured.
 */
export const FramedStoryFrame = forwardRef<
  HTMLDivElement,
  FramedStoryFrameProps
>(({ children }, ref) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const container = containerRef.current
    if (!container || typeof ResizeObserver === "undefined") return

    const observer = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / FRAMED_STORY_WIDTH)
    })
    observer.observe(container)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <Box
      ref={containerRef}
      position="relative"
      width="100%"
      overflow="hidden"
      style={{ aspectRatio: `${FRAMED_STORY_WIDTH} / ${FRAMED_STORY_HEIGHT}` }}
    >
      <Box
        ref={ref}
        data-testid="framed-story-slide"
        position="absolute"
        top={0}
        left={0}
        width={FRAMED_STORY_WIDTH}
        height={FRAMED_STORY_HEIGHT}
        style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        {children}
      </Box>
    </Box>
  )
})

FramedStoryFrame.displayName = "FramedStoryFrame"
