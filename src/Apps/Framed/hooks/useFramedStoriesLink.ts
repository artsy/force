import { FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import { useSystemContext } from "System/Hooks/useSystemContext"
import type * as React from "react"

/**
 * In the Artsy app the stories open in a modal, but the app only sees full
 * page loads, not client-side route changes. So in the app, the stories
 * link loads the page instead of routing to it.
 */
export const useFramedStoriesLink = () => {
  const { isEigen } = useSystemContext()

  const handleStoriesLinkClick = (event: React.MouseEvent) => {
    if (!isEigen) return

    event.preventDefault()
    window.location.assign(FRAMED_PATHS.stories)
  }

  return { handleStoriesLinkClick }
}
