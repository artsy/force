import { FRAMED_COLORS, FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import type * as React from "react"
import { HomeHeroUnitBase } from "./HomeHeroUnit"

interface HomeHeroUnitFramedProps {
  index: number
}

// “Your 2026, Framed” in the ornate frame. The resizer can't fetch Force's own
// images, so each layout gets its own pre-cut file. The campaign name is only in
// the picture, so it's the alt text.
const FRAMED_HOME_HERO_ALT = "Your 2026, Framed"

const FRAMED_HOME_HERO_IMAGES = {
  large: {
    alt: FRAMED_HOME_HERO_ALT,
    src: "/images/framed/home-hero.jpg",
    srcSet:
      "/images/framed/home-hero.jpg 1x, /images/framed/home-hero-2x.jpg 2x",
  },
  small: {
    alt: FRAMED_HOME_HERO_ALT,
    src: "/images/framed/home-hero-small.jpg",
    srcSet:
      "/images/framed/home-hero-small.jpg 1x, /images/framed/home-hero-small-2x.jpg 2x",
  },
}

/** “Your 2026, Framed”, for users who have a year in review */
export const HomeHeroUnitFramed: React.FC<HomeHeroUnitFramedProps> = ({
  index,
}) => {
  return (
    <HomeHeroUnitBase
      title="A personal retrospective for your year in art."
      body="The artists, works and moments that made your 2026"
      presizedImages={FRAMED_HOME_HERO_IMAGES}
      imagePlaceholderColor={FRAMED_COLORS.ink}
      link={{
        desktop: { text: "See Your Year", url: FRAMED_PATHS.page },
        mobile: { text: "See Your Year", url: FRAMED_PATHS.page },
      }}
      index={index}
    />
  )
}
