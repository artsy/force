import CloseIcon from "@artsy/icons/CloseIcon"
import ShareIcon from "@artsy/icons/ShareIcon"
import {
  Box,
  Button,
  Clickable,
  Flex,
  Spinner,
  useToasts,
} from "@artsy/palette"
import { FramedStoryCaptureContext } from "Apps/Framed/Components/Stories/FramedStoryCaptureContext"
import { FramedStoriesProgress } from "Apps/Framed/Components/Stories/FramedStoriesProgress"
import { FramedStoryFrame } from "Apps/Framed/Components/Stories/FramedStoryFrame"
import { FramedStoryIntro } from "Apps/Framed/Components/Stories/Slides/FramedStoryIntro"
import { FramedStoryNextYear } from "Apps/Framed/Components/Stories/Slides/FramedStoryNextYear"
import {
  FRAMED_STORY_DARK_SLIDES,
  FRAMED_STORY_SLIDES,
} from "Apps/Framed/Components/Stories/Slides/framedStorySlides"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import { getFramedStorySlides } from "Apps/Framed/Utils/getFramedStorySlides"
import { shareFramedSlide } from "Apps/Framed/Utils/shareFramedSlide"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import { useFramedStoryNavigation } from "Apps/Framed/hooks/useFramedStoryNavigation"
import { RouterLink } from "System/Components/RouterLink"
import { useEffect, useRef, useState } from "react"
import type * as React from "react"

const PAGE_VIEW_HREF = "/framed/2026?view=page"
const SHARE_ERROR = "Sorry, we couldn’t make your picture. Please try again."

export interface FramedStoriesProps {
  data: FramedPageData
}

export const FramedStories: React.FC<FramedStoriesProps> = ({ data }) => {
  const slides = getFramedStorySlides(data)
  const { index, isPaused, next, previous, pause, resume } =
    useFramedStoryNavigation({ count: slides.length })
  const { sendToast } = useToasts()

  const slideRef = useRef<HTMLDivElement>(null)
  const introRef = useRef<HTMLDivElement>(null)
  const isSharingRef = useRef(false)
  const [shareStatus, setShareStatus] = useState<"idle" | "sharing">("idle")

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next()
      if (event.key === "ArrowLeft") previous()
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [next, previous])

  const handleShare = async ({
    node,
    position,
  }: {
    node: HTMLElement | null
    position: number
  }) => {
    // A ref, not state: a second tap can land before the re-render
    if (!node || isSharingRef.current) return

    isSharingRef.current = true
    setShareStatus("sharing")
    pause()

    try {
      await shareFramedSlide({ node, position })
    } catch (error) {
      console.error("[framed] sharing a slide failed", error)
      sendToast({ variant: "error", message: SHARE_ERROR })
    } finally {
      isSharingRef.current = false
      setShareStatus("idle")
      resume()
    }
  }

  const slideId = slides[index]
  const Slide = FRAMED_STORY_SLIDES[slideId]
  const isSharing = shareStatus === "sharing"
  const controlsColor = FRAMED_STORY_DARK_SLIDES.has(slideId)
    ? "mono0"
    : "mono100"

  return (
    <Flex
      data-testid="framed-stories"
      data-position={index + 1}
      position="fixed"
      top={0}
      left={0}
      right={0}
      bottom={0}
      zIndex={1000}
      bg={FRAMED_COLORS.ink}
      justifyContent="center"
      alignItems="center"
    >
      <Box
        position="relative"
        width="100%"
        maxWidth={540}
        maxHeight="100%"
        style={{ aspectRatio: "540 / 960" }}
        onPointerDown={pause}
        onPointerUp={resume}
        onPointerLeave={resume}
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        {/* Tap zones lie under the slide, which lets taps through except on its
            own buttons: left third back, the rest forward */}
        <Flex position="absolute" top={0} left={0} right={0} bottom={0}>
          <Clickable
            aria-label="Previous slide"
            width="33%"
            height="100%"
            onClick={previous}
          />
          <Clickable
            aria-label="Next slide"
            flex={1}
            height="100%"
            onClick={next}
          />
        </Flex>

        <Box position="relative" style={{ pointerEvents: "none" }}>
          <FramedStoryCaptureContext.Provider
            value={{ isCapturing: isSharing }}
          >
            <FramedStoryFrame ref={slideRef}>
              {slideId === "nextYear" ? (
                <FramedStoryNextYear data={data}>
                  <Button
                    variant="primaryBlack"
                    size="large"
                    loading={isSharing}
                    onClick={() => {
                      handleShare({ node: introRef.current, position: 1 })
                    }}
                  >
                    Share your year
                  </Button>
                </FramedStoryNextYear>
              ) : (
                <Slide data={data} />
              )}
            </FramedStoryFrame>
          </FramedStoryCaptureContext.Provider>
        </Box>

        <Flex
          position="absolute"
          top={0}
          left={0}
          right={0}
          flexDirection="column"
          gap={1}
          p={1}
          data-testid="framed-stories-controls"
          data-color={controlsColor}
        >
          <FramedStoriesProgress
            count={slides.length}
            index={index}
            isPaused={isPaused}
            isLastStatic
            color={controlsColor}
          />
          <Flex justifyContent="flex-end" alignItems="center" gap={1}>
            <Clickable
              aria-label="Share this slide"
              disabled={isSharing}
              onClick={() => {
                handleShare({ node: slideRef.current, position: index + 1 })
              }}
            >
              {isSharing ? (
                <Box position="relative" width={18} height={18}>
                  <Spinner size="small" color={controlsColor} />
                </Box>
              ) : (
                <ShareIcon fill={controlsColor} />
              )}
            </Clickable>
            <RouterLink to={PAGE_VIEW_HREF} aria-label="Close">
              <CloseIcon fill={controlsColor} />
            </RouterLink>
          </Flex>
        </Flex>
      </Box>

      {/* The intro, kept off screen so “Share your year” can capture it */}
      <Box
        position="fixed"
        left="-10000px"
        top={0}
        width={540}
        aria-hidden="true"
      >
        <FramedStoryFrame ref={introRef}>
          <FramedStoryIntro data={data} />
        </FramedStoryFrame>
      </Box>
    </Flex>
  )
}
