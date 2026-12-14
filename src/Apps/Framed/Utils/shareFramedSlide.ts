import {
  FRAMED_STORY_HEIGHT,
  FRAMED_STORY_WIDTH,
} from "Apps/Framed/Components/Stories/FramedStoryFrame"

export type ShareFramedSlideResult = "shared" | "downloaded" | "cancelled"

interface ShareFramedSlideParams {
  /** The 540 × 960 slide node to capture */
  node: HTMLElement
  /** 1-based position of the slide, used in the file name */
  position: number
  /** The share sheet (where the browser supports it) or a download */
  method?: "share" | "download"
}

const PIXEL_RATIO = 2
const SHARE_TITLE = "My 2026, Framed on Artsy"

/**
 * Turns a slide into a 1080 × 1920 PNG and hands it to the share sheet, or
 * downloads it where the browser can't share files. Throws when the picture
 * can't be made.
 */
export const shareFramedSlide = async ({
  node,
  position,
  method = "share",
}: ShareFramedSlideParams): Promise<ShareFramedSlideResult> => {
  await waitForImages(node)

  const { toBlob } = await import("html-to-image")
  const options = {
    pixelRatio: PIXEL_RATIO,
    cacheBust: true,
    filter,
    width: FRAMED_STORY_WIDTH,
    height: FRAMED_STORY_HEIGHT,
    // The slide is scaled to fit the screen; the picture is drawn unscaled
    style: { transform: "none" },
  }

  // Safari can leave images out of the first capture; the second has them
  if (isSafari()) {
    await toBlob(node, options)
  }
  const blob = await toBlob(node, options)

  if (!blob) {
    throw new Error("Couldn’t make the Framed picture")
  }

  const file = new File([blob], `artsy-framed-2026-${position}.png`, {
    type: "image/png",
  })

  if (method === "share" && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: SHARE_TITLE })
      return "shared"
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return "cancelled"
      }
      throw error
    }
  }

  download(file)
  return "downloaded"
}

/** Whether the browser can hand an image to the share sheet (most phones) */
export const canShareFramedFiles = (): boolean => {
  if (typeof navigator === "undefined" || !navigator.canShare) return false

  const probe = new File([""], "artsy-framed-2026.png", { type: "image/png" })
  return navigator.canShare({ files: [probe] })
}

/** Buttons and other controls are marked so they stay out of the picture */
const filter = (node: HTMLElement): boolean => {
  return node.dataset?.framedShare !== "exclude"
}

const waitForImages = async (node: HTMLElement) => {
  const images = Array.from(node.querySelectorAll("img"))

  await Promise.all(
    images.map(image => {
      if (image.complete) return Promise.resolve()
      // A broken image shouldn't block the share; it just leaves a gap
      return image.decode().catch(() => {})
    })
  )
}

const isSafari = (): boolean => {
  return /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
}

const download = (file: File) => {
  const url = URL.createObjectURL(file)
  const link = document.createElement("a")
  link.href = url
  link.download = file.name
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
