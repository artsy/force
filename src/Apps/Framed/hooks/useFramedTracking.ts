import {
  ActionType,
  type ClickedShareButton,
  ContextModule,
  OwnerType,
  type Share,
} from "@artsy/cohesion"
import type { ShareFramedSlideResult } from "Apps/Framed/Utils/shareFramedSlide"
import { useSystemContext } from "System/Hooks/useSystemContext"
import { useTracking } from "react-tracking"

type FramedShareButtonModule =
  | ContextModule.framedHeader
  | ContextModule.framedClosing

const SHARE_SERVICES: Record<
  Exclude<ShareFramedSlideResult, "cancelled" | "blocked">,
  string
> = {
  shared: "share_sheet",
  downloaded: "download",
}

/**
 * Sharing on “Your Year, Framed”. Each page belongs to the person viewing
 * it, so the owner is the user.
 */
export const useFramedTracking = () => {
  const { trackEvent } = useTracking()
  const { user } = useSystemContext()
  const ownerID = user?.id ?? ""

  const trackClickedShareButton = (contextModule: FramedShareButtonModule) => {
    const event: ClickedShareButton = {
      action: ActionType.clickedShareButton,
      context_module: contextModule,
      context_owner_id: ownerID,
      context_owner_type: OwnerType.framed,
    }

    trackEvent(event)
  }

  /** A slide's picture was handed to the share sheet or downloaded */
  const trackSharedSlide = (result: ShareFramedSlideResult) => {
    if (result === "cancelled" || result === "blocked") return

    const event: Share = {
      action: ActionType.share,
      context_module: ContextModule.framedStories,
      context_owner_id: ownerID,
      context_owner_type: OwnerType.framed,
      service: SHARE_SERVICES[result],
    }

    trackEvent(event)
  }

  return { trackClickedShareButton, trackSharedSlide }
}
