import {
  FRAMED_STORY_HEIGHT,
  FRAMED_STORY_WIDTH,
} from "Apps/Framed/Components/Stories/FramedStoryFrame"

/**
 * `blocked`: the browser refused to open the share sheet (Safari, when the
 * tap was too long ago) and there was no download to fall back on
 */
export type ShareFramedSlideResult =
  | "shared"
  | "downloaded"
  | "cancelled"
  | "blocked"
export type ShareFramedSlideMethod = "share" | "download"

const PIXEL_RATIO = 2
const SHARE_TITLE = "My 2026, Framed on Artsy"
/** Safari starts a download after `click()` returns; revoking sooner fails it */
const REVOKE_DELAY_MS = 30_000

interface MakeFramedSlideFileParams {
  /** The 540 × 960 slide node to capture */
  node: HTMLElement
  /** 1-based position of the slide, used in the file name */
  position: number
}

/**
 * Turns a slide into a 1080 × 1920 PNG. Throws when the picture can't be
 * made. Kept apart from delivering it, so the picture can be made before the
 * tap that shares it (Safari only opens the share sheet right after a tap).
 */
export const makeFramedSlideFile = async ({
  node,
  position,
}: MakeFramedSlideFileParams): Promise<File> => {
  await waitForImages(node)

  const { toBlob } = await import("html-to-image")
  const options = {
    pixelRatio: PIXEL_RATIO,
    // Refetch images with CORS headers, in case a copy was cached without them
    cacheBust: true,
    // Resized artworks share one address and differ only in the query
    // string, which html-to-image drops from its cache key by default; the
    // first work fetched then stood in for every other one
    includeQueryParams: true,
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

  return new File([blob], `artsy-framed-2026-${position}.png`, {
    type: "image/png",
  })
}

interface DeliverFramedSlideFileParams {
  file: File
  /** The share sheet (where the browser supports it) or a download */
  method: ShareFramedSlideMethod
  /**
   * False in the Artsy app, whose web view has nowhere to put a download:
   * a refused share is then `blocked`, and no share sheet is an error
   */
  canDownload?: boolean
}

/**
 * Hands the picture to the share sheet, or downloads it. A share the browser
 * refuses (Safari, when the tap was too long ago) falls back to a download.
 */
export const deliverFramedSlideFile = async ({
  file,
  method,
  canDownload = true,
}: DeliverFramedSlideFileParams): Promise<ShareFramedSlideResult> => {
  if (method === "share" && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: SHARE_TITLE })
      return "shared"
    } catch (error) {
      if (!(error instanceof DOMException)) throw error
      if (error.name === "AbortError") return "cancelled"
      if (error.name !== "NotAllowedError") throw error
      if (!canDownload) return "blocked"
    }
  }

  if (!canDownload) {
    throw new Error("This browser can’t share the Framed picture")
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
  setTimeout(() => {
    URL.revokeObjectURL(url)
  }, REVOKE_DELAY_MS)
}
