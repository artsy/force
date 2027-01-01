import { ContextModule } from "@artsy/cohesion"
import { renderHook } from "@testing-library/react-hooks"
import { useFramedTracking } from "Apps/Framed/hooks/useFramedTracking"
import { useSystemContext } from "System/Hooks/useSystemContext"
import { useTracking } from "react-tracking"

jest.mock("react-tracking")
jest.mock("System/Hooks/useSystemContext")

describe("useFramedTracking", () => {
  const trackEvent = jest.fn()

  beforeEach(() => {
    ;(useTracking as jest.Mock).mockImplementation(() => ({ trackEvent }))
    ;(useSystemContext as jest.Mock).mockImplementation(() => ({
      user: { id: "user-id" },
    }))
  })

  afterEach(() => {
    jest.clearAllMocks()
  })

  it("tracks a click on a share button, with where it was", () => {
    const { result } = renderHook(() => useFramedTracking())

    result.current.trackClickedShareButton(ContextModule.framedHeader)

    expect(trackEvent).toHaveBeenCalledWith({
      action: "clickedShareButton",
      context_module: "framedHeader",
      context_owner_id: "user-id",
      context_owner_type: "framed",
    })
  })

  it("tracks a shared slide as sent through the share sheet", () => {
    const { result } = renderHook(() => useFramedTracking())

    result.current.trackSharedSlide("shared")

    expect(trackEvent).toHaveBeenCalledWith({
      action: "share",
      context_module: "framedStories",
      context_owner_id: "user-id",
      context_owner_type: "framed",
      service: "share_sheet",
    })
  })

  it("tracks a downloaded slide", () => {
    const { result } = renderHook(() => useFramedTracking())

    result.current.trackSharedSlide("downloaded")

    expect(trackEvent).toHaveBeenCalledWith(
      expect.objectContaining({ action: "share", service: "download" }),
    )
  })

  it("tracks nothing when the share sheet couldn’t open", () => {
    const { result } = renderHook(() => useFramedTracking())

    result.current.trackSharedSlide("blocked")

    expect(trackEvent).not.toHaveBeenCalled()
  })

  it("tracks nothing when the share sheet was dismissed", () => {
    const { result } = renderHook(() => useFramedTracking())

    result.current.trackSharedSlide("cancelled")

    expect(trackEvent).not.toHaveBeenCalled()
  })
})
