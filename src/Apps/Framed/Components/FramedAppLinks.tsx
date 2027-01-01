import { Box } from "@artsy/palette"
import type * as React from "react"

/**
 * Artsy links on Framed load the page instead of routing to it client-side.
 * The Artsy app only sees full page loads in its web view, so a routed link
 * would open the next page inside the web view instead of the app's own
 * screen, and skip any server redirect. The web does the same, to keep one
 * behaviour.
 */
export const FramedAppLinks: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const handleClickCapture = (event: React.MouseEvent<HTMLElement>) => {
    const href = getFullPageHref(event)
    if (!href) return

    event.preventDefault()
    window.location.assign(href)
  }

  return <Box onClickCapture={handleClickCapture}>{children}</Box>
}

const getFullPageHref = (event: React.MouseEvent<HTMLElement>) => {
  const isPlainClick =
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey

  if (event.defaultPrevented || !isPlainClick) {
    return null
  }

  const anchor = (event.target as HTMLElement).closest?.("a")
  const rawHref = anchor?.getAttribute("href")

  if (!anchor || !rawHref || rawHref.startsWith("#")) {
    return null
  }

  const isSameTab = !anchor.target || anchor.target === "_self"
  if (!isSameTab || anchor.hasAttribute("download")) {
    return null
  }

  const url = new URL(anchor.href, window.location.href)
  if (url.origin !== window.location.origin) {
    return null
  }

  return url.href
}
