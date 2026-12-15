import { FRAMED_COLORS, FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import type * as React from "react"
import { HomeHeroUnitBase } from "./HomeHeroUnit"

interface HomeHeroUnitFramedProps {
  index: number
}

/** “Your 2026, Framed”, for users who have a year in review */
export const HomeHeroUnitFramed: React.FC<HomeHeroUnitFramedProps> = ({
  index,
}) => {
  return (
    <HomeHeroUnitBase
      title="Your 2026, Framed"
      body="Take a look back at your year in art: the artists, works and moments that stayed with you."
      // Placeholder until the campaign image is ready
      imageUrl={null}
      imagePlaceholderColor={FRAMED_COLORS.ink}
      link={{
        desktop: { text: "See Your Year", url: FRAMED_PATHS.page },
        mobile: { text: "See Your Year", url: FRAMED_PATHS.page },
      }}
      index={index}
    />
  )
}
