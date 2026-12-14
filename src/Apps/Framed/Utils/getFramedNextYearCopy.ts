import { FRAMED_LINKS } from "Apps/Framed/Utils/framedConstants"

/** “On to 2027” copy, shared by the page and the last story slide */
export const getFramedNextYearCopy = (hasPersonalRecommendations: boolean) => {
  if (hasPersonalRecommendations) {
    return {
      intro:
        "We got to know your taste in 2026. Here are a few artworks we think you’ll love to kick off the new year.",
      buttonLabel: "See More for You",
      buttonHref: FRAMED_LINKS.recommendations,
    }
  }

  return {
    intro:
      "Here are a few of the most-loved works on Artsy, for a little inspiration as you head into the new year.",
    buttonLabel: "Explore Now",
    buttonHref: FRAMED_LINKS.mostLoved,
  }
}
