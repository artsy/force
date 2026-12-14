import type { FramedPageData } from "Apps/Framed/framedTypes"

export type FramedStorySlideId =
  | "intro"
  | "highlights"
  | "topArtist"
  | "freshDiscoveries"
  | "galleryWall"
  | "nextYear"

/** The slides to show, in order; a slide with nothing to show is skipped */
export const getFramedStorySlides = (
  data: FramedPageData
): FramedStorySlideId[] => {
  const { topArtist, freshDiscoveries, galleryWall } = data
  const hasWall = Object.values(galleryWall).some(Boolean)

  const slides: Array<[FramedStorySlideId, boolean]> = [
    ["intro", true],
    ["highlights", true],
    ["topArtist", Boolean(topArtist)],
    ["freshDiscoveries", freshDiscoveries.length > 0],
    ["galleryWall", hasWall],
    // Kept even without recommendations: it holds the button and the share
    ["nextYear", true],
  ]

  return slides.flatMap(([id, isShown]) => {
    return isShown ? [id] : []
  })
}
