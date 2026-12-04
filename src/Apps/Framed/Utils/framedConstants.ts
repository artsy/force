import type { BoxProps, FlexProps } from "@artsy/palette"

/**
 * Campaign colours. These sit outside Palette's colour tokens on purpose;
 * they are the only raw hex values the page uses.
 */
export const FRAMED_COLORS = {
  ink: "#111111",
  cyan: "#40DFDE",
  yellow: "#FFD56B",
  stats: "#FFF6DC",
  feature: "#EAF7F5",
  galleryWall: "#FFF8E5",
} as const

/** Section padding: 60/40 desktop, 40/20 mobile */
export const SECTION_PADDING: Pick<BoxProps, "py" | "px"> = {
  py: [4, 6],
  px: [2, 4],
}

/** 30px isn't on Palette's space scale, hence the pixel string on mobile */
export const SECTION_GAP: FlexProps["gap"] = ["30px", 4]
