import { FRAMED_COLORS, FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import type * as React from "react"
import { HomeHeroUnitBase } from "./HomeHeroUnit"

interface HomeHeroUnitFramedProps {
  index: number
}

// “Your 2026, Framed” in the ornate frame. The resizer can't fetch Force's own
// images, so the desktop picture is pre-cut. The campaign name is only in
// the picture, so it's the alt text.
const FRAMED_HOME_HERO_ALT = "Your 2026, Framed"

// The phone picture is uploaded to files.artsy.net and sized by the resizer
const FRAMED_HOME_HERO_SMALL_1X =
  "https://d7hftxdivxxvm.cloudfront.net?height=666&quality=80&resize_to=fit&src=https%3A%2F%2Ffiles.artsy.net%2Fimages%2Fhome-hero-small.jpg&width=1000"
const FRAMED_HOME_HERO_SMALL_2X =
  "https://d7hftxdivxxvm.cloudfront.net?height=1332&quality=80&resize_to=fit&src=https%3A%2F%2Ffiles.artsy.net%2Fimages%2Fhome-hero-small.jpg&width=2000"

const FRAMED_HOME_HERO_IMAGES = {
  large: {
    alt: FRAMED_HOME_HERO_ALT,
    src: "/images/framed/home-hero.jpg",
    srcSet:
      "/images/framed/home-hero.jpg 1x, /images/framed/home-hero-2x.jpg 2x",
  },
  small: {
    alt: FRAMED_HOME_HERO_ALT,
    src: FRAMED_HOME_HERO_SMALL_1X,
    srcSet: `${FRAMED_HOME_HERO_SMALL_1X} 1x, ${FRAMED_HOME_HERO_SMALL_2X} 2x`,
  },
}

/** “Your 2026, Framed”, for users who have a year in review */
export const HomeHeroUnitFramed: React.FC<HomeHeroUnitFramedProps> = ({
  index,
}) => {
  return (
    <HomeHeroUnitBase
      title="Your Year in Art"
      body="Revisit the discoveries and standout works that made 2026 memorable."
      presizedImages={FRAMED_HOME_HERO_IMAGES}
      imagePlaceholderColor={FRAMED_COLORS.ink}
      link={{
        desktop: { text: "See the Highlights", url: FRAMED_PATHS.page },
        mobile: { text: "See the Highlights", url: FRAMED_PATHS.page },
      }}
      index={index}
    />
  )
}
