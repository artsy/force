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
 * The ornate frame around the header, from the Figma file
 * (“nocturne-frame-transparent”): 1800 × 1974, three times the header's
 * 600 × 658, so it stays sharp on high-density screens
 */
export const FRAMED_FRAME_IMAGE = "/images/framed/nocturne-frame-3x.png"

/** The scrolling page is the default; the story slides have their own page */
export const FRAMED_PATHS = {
  page: "/framed/2026",
  stories: "/framed/2026/stories",
} as const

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
