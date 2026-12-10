import type { BoxProps, FlexProps } from "@artsy/palette"

/**
 * Campaign colours, from the v10 design. These sit outside Palette's colour
 * tokens on purpose; they are the only raw hex values the page uses.
 */
export const FRAMED_COLORS = {
  ink: "#1A1A1A",
  /** “Framed”, “year of art.” and the stat dividers */
  sky: "#52C8FF",
  /** Numbers, the top artist’s name and gallery-wall lead-ins */
  deepBlue: "#005B85",
  /** The top-artist panel and section dividers */
  paleBlue: "#DAF3FF",
  cream: "#FFFCE9",
  /** The most-saved medium in “The common thread” */
  medium: "#9B5A00",
} as const

/**
 * The decorative frame images around the header and its three works. They
 * live in Figma (“nocturne-frame-transparent” and “cyanotype-frame-transparent”)
 * and need uploading to files.artsy.net; until then the page draws a plain
 * sky-blue frame instead.
 */
export const FRAMED_FRAME_IMAGES: {
  header: string | null
  works: string | null
} = {
  header: null,
  works: null,
}

export const FRAMED_LINKS = {
  recommendations: "/recommendations/artworks",
  mostLoved: "/collection/most-loved",
} as const

/** Section padding: 60/40 desktop, 40/20 mobile */
export const SECTION_PADDING: Pick<BoxProps, "py" | "px"> = {
  py: [4, 6],
  px: [2, 4],
}

/** 30px isn't on Palette's space scale, hence the pixel string on mobile */
export const SECTION_GAP: FlexProps["gap"] = ["30px", 4]
