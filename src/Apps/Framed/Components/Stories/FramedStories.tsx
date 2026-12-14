import CloseIcon from "@artsy/icons/CloseIcon"
import ShareIcon from "@artsy/icons/ShareIcon"
import { Box, Clickable, Flex, Spinner, Text, useToasts } from "@artsy/palette"
import { FramedStoryCaptureContext } from "Apps/Framed/Components/Stories/FramedStoryCaptureContext"
import { FramedStoriesProgress } from "Apps/Framed/Components/Stories/FramedStoriesProgress"
import { FramedStoryFrame } from "Apps/Framed/Components/Stories/FramedStoryFrame"
import {
  FRAMED_STORY_DARK_SLIDES,
  FRAMED_STORY_SLIDES,
} from "Apps/Framed/Components/Stories/Slides/framedStorySlides"
import { FRAMED_COLORS, FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import { getFramedStorySlides } from "Apps/Framed/Utils/getFramedStorySlides"
import {
  canShareFramedFiles,
  shareFramedSlide,
} from "Apps/Framed/Utils/shareFramedSlide"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import { useFramedStoryNavigation } from "Apps/Framed/hooks/useFramedStoryNavigation"
import { RouterLink } from "System/Components/RouterLink"
import { useEffect, useRef, useState } from "react"
import type * as React from "react"
import styled from "styled-components"

const SHARE_ERROR = "Sorry, we couldn’t make your picture. Please try again."
const ICON_SIZE = 24

type ShareStatus = "idle" | "choosing" | "sharing"

export interface FramedStoriesProps {
  data: FramedPageData
}

export const FramedStories: React.FC<FramedStoriesProps> = ({ data }) => {
  const slides = getFramedStorySlides(data)
  const { index, isPaused, next, previous, pause, resume } =
    useFramedStoryNavigation({ count: slides.length })
  const { sendToast } = useToasts()

  const slideRef = useRef<HTMLDivElement>(null)
  const isSharingRef = useRef(false)
  const [shareStatus, setShareStatus] = useState<ShareStatus>("idle")
  // Read after mount: the server can't know what the browser supports
  const [canShare, setCanShare] = useState(false)

  useEffect(() => {
    setCanShare(canShareFramedFiles())
  }, [])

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

  const handleShareButton = () => {
    if (shareStatus === "sharing") return

    if (shareStatus === "choosing") {
      setShareStatus("idle")
      resume()
      return
    }

    setShareStatus("choosing")
    pause()
  }

  const handleShare = async (method: "share" | "download") => {
    const node = slideRef.current
    // A ref, not state: a second tap can land before the re-render
    if (!node || isSharingRef.current) return

    isSharingRef.current = true
    setShareStatus("sharing")
    pause()

    try {
      await shareFramedSlide({ node, position: index + 1, method })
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
      <SlideArea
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
              <Slide data={data} />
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
              aria-label="Share or download this slide"
              aria-expanded={shareStatus === "choosing"}
              disabled={isSharing}
              p={0.5}
              onClick={handleShareButton}
            >
              {isSharing ? (
                <Box position="relative" width={ICON_SIZE} height={ICON_SIZE}>
                  <Spinner size="small" color={controlsColor} />
                </Box>
              ) : (
                <ShareIcon
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  fill={controlsColor}
                />
              )}
            </Clickable>
            <RouterLink to={FRAMED_PATHS.page} aria-label="Close">
              <Box p={0.5}>
                <CloseIcon
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  fill={controlsColor}
                />
              </Box>
            </RouterLink>
          </Flex>

          {shareStatus === "choosing" && (
            <Flex
              alignSelf="flex-end"
              flexDirection="column"
              bg="mono0"
              color="mono100"
              py={1}
              minWidth={200}
              style={{ boxShadow: "0 2px 10px rgba(0, 0, 0, 0.2)" }}
            >
              {/* Only phones and some browsers can hand an image to the share
                  sheet (and from there to Instagram, WhatsApp and so on) */}
              {canShare && (
                <Clickable
                  px={2}
                  py={1}
                  textAlign="left"
                  onClick={() => {
                    handleShare("share")
                  }}
                >
                  <Text variant="sm">Share…</Text>
                </Clickable>
              )}
              <Clickable
                px={2}
                py={1}
                textAlign="left"
                onClick={() => {
                  handleShare("download")
                }}
              >
                <Text variant="sm">Download image</Text>
              </Clickable>
            </Flex>
          )}
        </Flex>
      </SlideArea>
    </Flex>
  )
}

/**
 * As wide as it can be while the whole 9:16 slide still fits the screen, up
 * to 540px. `dvh` follows a phone's browser bars; `vh` covers older browsers.
 */
const SlideArea = styled.div`
  position: relative;
  aspect-ratio: 540 / 960;
  width: min(100vw, 540px, calc(100vh * 9 / 16));
  width: min(100vw, 540px, calc(100dvh * 9 / 16));
`
