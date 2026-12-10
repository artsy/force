import type { FramedArtwork } from "Apps/Framed/framedTypes"

type FramedArtworkAvailability = Pick<
  FramedArtwork,
  "isSold" | "isForSale" | "isAcquireable" | "isOfferable" | "isInquireable"
>

/** A sold or closed work: the price is hidden and the link reads “See It Again” */
export const isFramedArtworkUnavailable = (
  artwork: FramedArtworkAvailability
): boolean => {
  return artwork.isSold || !artwork.isForSale
}

/** The link under a gallery-wall work */
export const getFramedWallAction = (
  artwork: FramedArtworkAvailability
): string => {
  if (isFramedArtworkUnavailable(artwork)) return "See It Again"
  return "Shop Now"
}

/** The link under an “On to 2027” work, by how it can be bought */
export const getFramedRecommendationAction = (
  artwork: FramedArtworkAvailability
): string => {
  if (isFramedArtworkUnavailable(artwork)) return "See It Again"
  if (artwork.isAcquireable) return "Purchase"
  if (artwork.isOfferable) return "Make an Offer"
  if (artwork.isInquireable) return "Inquire"
  return "View Work"
}
