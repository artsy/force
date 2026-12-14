import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import { FramedStoryFreshDiscoveries } from "Apps/Framed/Components/Stories/Slides/FramedStoryFreshDiscoveries"
import { FramedStoryGalleryWall } from "Apps/Framed/Components/Stories/Slides/FramedStoryGalleryWall"
import { FramedStoryHighlights } from "Apps/Framed/Components/Stories/Slides/FramedStoryHighlights"
import { FramedStoryIntro } from "Apps/Framed/Components/Stories/Slides/FramedStoryIntro"
import { FramedStoryNextYear } from "Apps/Framed/Components/Stories/Slides/FramedStoryNextYear"
import { FramedStoryTopArtist } from "Apps/Framed/Components/Stories/Slides/FramedStoryTopArtist"
import type { FramedStorySlideId } from "Apps/Framed/Utils/getFramedStorySlides"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import type * as React from "react"

export const FRAMED_STORY_SLIDES: Record<
  FramedStorySlideId,
  React.FC<{ data: FramedPageData }>
> = {
  intro: FramedStoryIntro,
  highlights: FramedStoryHighlights,
  topArtist: FramedStoryTopArtist,
  freshDiscoveries: FramedStoryFreshDiscoveries,
  galleryWall: FramedStoryGalleryWall,
  nextYear: FramedStoryNextYear,
}

/** Slides on a dark background; the on-screen controls turn white on these */
export const FRAMED_STORY_DARK_SLIDES: ReadonlySet<FramedStorySlideId> =
  new Set(["intro", "topArtist", "galleryWall"])

/** Each slide’s background, matching its `FramedStoryCanvas` */
export const FRAMED_STORY_SLIDE_BACKGROUNDS: Record<FramedStorySlideId, string> =
  {
    intro: FRAMED_COLORS.ink,
    highlights: FRAMED_COLORS.cream,
    topArtist: FRAMED_COLORS.ink,
    freshDiscoveries: FRAMED_COLORS.paleBlue,
    galleryWall: FRAMED_COLORS.ink,
    nextYear: FRAMED_COLORS.cream,
  }
