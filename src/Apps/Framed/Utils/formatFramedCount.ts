interface FormatFramedCountParams {
  count: number | string
  /** Counts below this show as “<floor”, e.g. 10 → “<10” */
  floor: number
}

/** How the export writes counts it has already bucketed */
const BUCKETED = /^(under|less than)\s+\d+$/i

/**
 * Small counts read as a judgement in a celebratory page, so they show as
 * “<10” (artworks, artists) or “<30” (active days), as in the email.
 * The export writes those as text (“Under 10”, “Less than 30”); a count with
 * thousands separators (“1,284”) is still a number. Any other text is shown
 * as given rather than guessed at.
 */
export const formatFramedCount = ({
  count,
  floor,
}: FormatFramedCountParams): string => {
  if (typeof count === "string" && BUCKETED.test(count.trim())) {
    return `<${floor}`
  }

  const value =
    typeof count === "number" ? count : Number(count.replace(/,/g, ""))

  if (Number.isNaN(value)) return String(count)
  if (value < floor) return `<${floor}`

  return value.toLocaleString("en-US")
}
