interface FormatFramedCountParams {
  count: number | string
  /** Counts below this show as “<floor”, e.g. 10 → “<10” */
  floor: number
}

/**
 * Small counts read as a judgement in a celebratory page, so they show as
 * “<10” (artworks, artists) or “<30” (active days), as in the email.
 * The export already buckets them as text (“Under 10”, “Less than 30”), so
 * any value that isn’t a number is shown as “<floor” too.
 */
export const formatFramedCount = ({
  count,
  floor,
}: FormatFramedCountParams): string => {
  const value = typeof count === "number" ? count : Number(count)

  if (Number.isNaN(value) || value < floor) return `<${floor}`

  return value.toLocaleString("en-US")
}
