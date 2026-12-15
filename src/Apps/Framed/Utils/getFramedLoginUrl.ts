interface GetFramedLoginUrlParams {
  /** The Framed page asked for, e.g. /framed/2026 */
  path: string
  /** Its query string, with or without the leading “?” */
  search: string
}

/**
 * Logged-out visitors, often straight from the year-in-review email, are sent
 * to log in first. The page they asked for keeps its whole query string, and
 * the login page itself carries the UTM tags, so the visit is still credited
 * to the email campaign.
 */
export const getFramedLoginUrl = ({
  path,
  search,
}: GetFramedLoginUrlParams): string => {
  const query = new URLSearchParams(search)
  const params = new URLSearchParams()

  query.forEach((value, key) => {
    if (key.startsWith("utm_")) params.append(key, value)
  })

  const queryString = query.toString()
  params.set("redirectTo", queryString ? `${path}?${queryString}` : path)

  return `/login?${params.toString()}`
}
