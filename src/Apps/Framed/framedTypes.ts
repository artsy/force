/**
 * Shape of the "Your 2026, Framed" page data. `FramedApp` builds it from
 * Metaphysics' `me.framed` (see `Utils/framedPageData.ts`), so the section
 * components stay plain and can be tested with `fixtures/framed2026.json`.
 */

export interface FramedImage {
  url: string
  aspectRatio: number
  width: number | null
  height: number | null
}

export interface FramedArtwork {
  slug: string
  title: string
  date: string | null
  artistNames: string
  partner: { name: string } | null
  /** Price display, as Metaphysics' `saleMessage` */
  saleMessage: string | null
  /** Sold, or bidding closed: show “See It Again” instead of a price */
  isSold: boolean
  isForSale: boolean
  isAcquireable: boolean
  isOfferable: boolean
  isInquireable: boolean
  image: FramedImage | null
  href: string
}

export interface FramedArtist {
  slug: string
  name: string
  nationality: string | null
  href: string
  /** One artwork image for the artist card */
  image: FramedImage | null
}

/**
 * Personal stats from the year-in-review export. Counts may already be
 * bucketed (“<10”), so they are kept as given and formatted by
 * `formatFramedCount`.
 */
export interface FramedUser {
  firstName: string | null
  artworksViewed: number | string
  artistsCaught: number | string
  daysWithArt: number | string
  busiestMonth: string | null
  /** Cleaned up for display; “uncategorizable” for Gravity’s “Other” */
  topMedium: string | null
}

/** A blank slot is skipped, so the wall can show fewer than four works */
export interface FramedGalleryWall {
  firstDiscovery: FramedArtwork | null
  newestAddition: FramedArtwork | null
  centerpiece: FramedArtwork | null
  commonThread: FramedArtwork | null
}

/**
 * A header slot: normally an artwork, back-filled with an artist (shown with
 * one of their works) when the user is short on works.
 */
export type FramedHeroItem =
  | { artwork: FramedArtwork; artist?: never }
  | { artist: FramedArtist; artwork?: never }

export interface FramedPageData {
  user: FramedUser
  /** The 3 framed works in the header, left to right */
  hero: FramedHeroItem[]
  /** Missing for a user with no top artist: the panel is hidden */
  topArtist: {
    artist: FramedArtist
    featureArtwork: FramedArtwork | null
  } | null
  /** Two or three; the top artist never repeats here */
  freshDiscoveries: FramedArtist[]
  galleryWall: FramedGalleryWall
  /** Up to three; none means the rail is hidden */
  recommendations: FramedArtwork[]
  /**
   * True when at least one recommendation is personal (“We Think You’ll
   * Love”); false when all are back-filled from the Most Loved collection.
   */
  hasPersonalRecommendations: boolean
}
