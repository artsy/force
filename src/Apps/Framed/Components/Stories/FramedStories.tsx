import CloseIcon from "@artsy/icons/CloseIcon"
import ShareIcon from "@artsy/icons/ShareIcon"
import { Box, Clickable, Flex, Spinner, Text, useToasts } from "@artsy/palette"
import { FramedStoryCaptureContext } from "Apps/Framed/Components/Stories/FramedStoryCaptureContext"
import {
  FramedStoriesProgress,
  type FramedStoriesControlsColor,
} from "Apps/Framed/Components/Stories/FramedStoriesProgress"
import { FramedStoryFrame } from "Apps/Framed/Components/Stories/FramedStoryFrame"
import {
  FRAMED_STORY_DARK_SLIDES,
  FRAMED_STORY_SLIDES,
} from "Apps/Framed/Components/Stories/Slides/framedStorySlides"
import { FRAMED_COLORS, FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import { getFramedStorySlides } from "Apps/Framed/Utils/getFramedStorySlides"
import {
  type ShareFramedSlideMethod,
  canShareFramedFiles,
  deliverFramedSlideFile,
  makeFramedSlideFile,
} from "Apps/Framed/Utils/shareFramedSlide"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import { useFramedStoryNavigation } from "Apps/Framed/hooks/useFramedStoryNavigation"
import { RouterLink } from "System/Components/RouterLink"
import { useSystemContext } from "System/Hooks/useSystemContext"
import { useEffect, useRef, useState } from "react"
import type * as React from "react"
import styled from "styled-components"
import { useFramedTracking } from "Apps/Framed/hooks/useFramedTracking"

const SHARE_ERROR = "Sorry, we couldn’t make your picture. Please try again."
const APP_SHARE_AGAIN = "Your picture is ready. Tap share again."
/** Past the slide's animations (the count-up takes 1.2s) */
const APP_PICTURE_DELAY_MS = 1500

/** A slide's picture, made ahead of the tap that shares it */
interface PreparedPicture {
  index: number
  picture: Promise<File>
  /** Set once the picture is made */
  file: File | null
}
const ICON_SIZE = 24

type ShareStatus = "idle" | "choosing" | "sharing"

export interface FramedStoriesProps {
  data: FramedPageData
}

export const FramedStories: React.FC<FramedStoriesProps> = ({ data }) => {
  const slides = getFramedStorySlides(data)
  const { index, isPaused, isHeld, next, previous, pause, resume, toggleHold } =
    useFramedStoryNavigation({ count: slides.length })
  const { isEigen } = useSystemContext()
  const { trackSharedSlide } = useFramedTracking()
  const { sendToast } = useToasts()

  const slideRef = useRef<HTMLDivElement>(null)
  const isSharingRef = useRef(false)
  // The picture, started when the menu opens so it's ready by the tap
  const pictureRef = useRef<Promise<File> | null>(null)
  const [shareStatus, setShareStatus] = useState<ShareStatus>("idle")
  // Read after mount: the server can't know what the browser supports
  const [canShare, setCanShare] = useState(false)

  useEffect(() => {
    setCanShare(canShareFramedFiles())
  }, [])

  // In the app the share button opens the share sheet straight from the tap,
  // which only works with the picture already made. So each slide's picture
  // is made once its animations have finished.
  const preparedRef = useRef<PreparedPicture | null>(null)

  const preparePicture = (slideIndex: number) => {
    const node = slideRef.current
    if (!node) return null

    const prepared: PreparedPicture = {
      index: slideIndex,
      picture: makeFramedSlideFile({ node, position: slideIndex + 1 }),
      file: null,
    }
    prepared.picture
      .then(file => {
        prepared.file = file
      })
      // Reported if someone taps share; until then keep quiet
      .catch(() => {})
    preparedRef.current = prepared

    return prepared
  }

  // biome-ignore lint/correctness/useExhaustiveDependencies: runs per slide
  useEffect(() => {
    if (!isEigen) return

    preparedRef.current = null
    const timer = setTimeout(() => {
      preparePicture(index)
    }, APP_PICTURE_DELAY_MS)

    return () => {
      clearTimeout(timer)
    }
  }, [index, isEigen])

  const handleAppShare = async () => {
    if (isSharingRef.current) return

    const prepared =
      preparedRef.current?.index === index
        ? preparedRef.current
        : preparePicture(index)
    if (!prepared) return

    isSharingRef.current = true
    setShareStatus("sharing")
    pause()

    try {
      // No await when the picture is ready, so the share sheet opens while
      // the tap still counts
      const file = prepared.file ?? (await prepared.picture)
      const result = await deliverFramedSlideFile({
        file,
        method: "share",
        canDownload: false,
      })
      trackSharedSlide(result)

      // The picture is ready now, so the next tap opens the sheet
      if (result === "blocked") {
        sendToast({ variant: "message", message: APP_SHARE_AGAIN })
      }
    } catch (error) {
      console.error("[framed] sharing a slide failed", error)
      sendToast({ variant: "error", message: SHARE_ERROR })
    } finally {
      isSharingRef.current = false
      setShareStatus("idle")
      resume()
    }
  }

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") next()
      if (event.key === "ArrowLeft") previous()

      // Space on a focused button already presses that button
      if (event.key === " " && !isInteractive(event.target)) {
        event.preventDefault()
        toggleHold()
      }
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [next, previous, toggleHold])

  const handleShareButton = () => {
    if (shareStatus === "sharing") return

    if (shareStatus === "choosing") {
      pictureRef.current = null
      setShareStatus("idle")
      resume()
      return
    }

    setShareStatus("choosing")
    pause()

    const node = slideRef.current
    if (!node) return

    // Safari only opens the share sheet right after a tap, so the picture is
    // made now and “Share…” can hand it over at once
    const picture = makeFramedSlideFile({ node, position: index + 1 })
    // Errors are reported when an option is chosen; until then keep quiet
    picture.catch(() => {})
    pictureRef.current = picture
  }

  const handleShare = async (method: ShareFramedSlideMethod) => {
    const picture = pictureRef.current
    // A ref, not state: a second tap can land before the re-render
    if (!picture || isSharingRef.current) return

    isSharingRef.current = true
    setShareStatus("sharing")

    try {
      const file = await picture
      const result = await deliverFramedSlideFile({ file, method })
      trackSharedSlide(result)
    } catch (error) {
      console.error("[framed] sharing a slide failed", error)
      sendToast({ variant: "error", message: SHARE_ERROR })
    } finally {
      pictureRef.current = null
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
        data-testid="framed-stories-slide-area"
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
            value={{ isCapturing: shareStatus !== "idle" }}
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
            // The whole share flow holds the slide: lifting a finger or
            // moving off the slide must not move it on mid-capture
            isPaused={isPaused || shareStatus !== "idle"}
            isLastStatic
            color={controlsColor}
            onComplete={next}
          />
          <Flex justifyContent="flex-end" alignItems="center" gap={1}>
            {/* Slides move on every 6s; this lets anyone stop them to read */}
            <Clickable
              aria-label="Pause slides"
              aria-pressed={isHeld}
              p={0.5}
              onClick={toggleHold}
            >
              <PauseGlyph isHeld={isHeld} color={controlsColor} />
            </Clickable>
            {/* In the app there's nowhere for a download to go, so the
                button goes straight to the share sheet */}
            <Clickable
              aria-label={
                isEigen ? "Share this slide" : "Share or download this slide"
              }
              aria-expanded={isEigen ? undefined : shareStatus === "choosing"}
              disabled={isSharing}
              p={0.5}
              onClick={isEigen ? handleAppShare : handleShareButton}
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
            {/* In the app the stories sit in a modal, which has its own close */}
            {!isEigen && (
              <RouterLink to={FRAMED_PATHS.page} aria-label="Close">
                <Box p={0.5}>
                  <CloseIcon
                    width={ICON_SIZE}
                    height={ICON_SIZE}
                    fill={controlsColor}
                  />
                </Box>
              </RouterLink>
            )}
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

const isInteractive = (target: EventTarget | null) => {
  return (
    target instanceof HTMLElement &&
    Boolean(target.closest("button, a, input, textarea, select"))
  )
}

interface PauseGlyphProps {
  isHeld: boolean
  color: FramedStoriesControlsColor
}

/** Two bars while playing, a play triangle while paused; @artsy/icons has neither */
const PauseGlyph: React.FC<PauseGlyphProps> = ({ isHeld, color }) => {
  const fill = color === "mono0" ? "white" : "black"

  return (
    <svg
      width={ICON_SIZE}
      height={ICON_SIZE}
      viewBox="0 0 18 18"
      fill={fill}
      aria-hidden
      style={{ display: "block" }}
    >
      <title>{isHeld ? "Play" : "Pause"}</title>
      {isHeld ? (
        <path d="M5 3l10 6-10 6z" />
      ) : (
        <path d="M4.5 3h3v12h-3zM10.5 3h3v12h-3z" />
      )}
    </svg>
  )
}
