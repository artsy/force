/**
 * The same window as the app’s home-view quick link (Metaphysics). It starts at
 * 10:00 London time (GMT in December), when the team is around for the launch.
 */
const FRAMED_PROMO_START_AT = Date.parse("2026-12-17T10:00:00Z")
const FRAMED_PROMO_END_AT = Date.parse("2027-01-08T00:00:00Z")

/** Whether “Your 2026, Framed” is promoted on artsy.net (end exclusive) */
export const isFramedPromoShowing = (now: Date): boolean => {
  const time = now.getTime()

  return time >= FRAMED_PROMO_START_AT && time < FRAMED_PROMO_END_AT
}
