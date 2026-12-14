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
} as const

export const FRAMED_LINKS = {
  recommendations: "/recommendations/artworks",
  mostLoved: "/collection/most-loved",
} as const
