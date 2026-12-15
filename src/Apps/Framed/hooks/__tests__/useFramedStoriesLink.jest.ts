import { renderHook } from "@testing-library/react-hooks"
import { useFramedStoriesLink } from "Apps/Framed/hooks/useFramedStoriesLink"
import { useSystemContext } from "System/Hooks/useSystemContext"

jest.mock("System/Hooks/useSystemContext")

describe("useFramedStoriesLink", () => {
  const originalLocation = window.location
  const assign = jest.fn()

  beforeEach(() => {
    assign.mockReset()
    Object.defineProperty(window, "location", {
      value: { ...originalLocation, assign },
      writable: true,
    })
  })

  afterEach(() => {
    Object.defineProperty(window, "location", {
      value: originalLocation,
      writable: true,
    })
  })

  const click = () => {
    const event = { preventDefault: jest.fn() }
    const { result } = renderHook(() => useFramedStoriesLink())
    result.current.handleStoriesLinkClick(event as any)
    return event
  }

  it("in the app, loads the stories page so the app can open its modal", () => {
    ;(useSystemContext as jest.Mock).mockReturnValue({ isEigen: true })

    const event = click()

    expect(event.preventDefault).toHaveBeenCalled()
    expect(assign).toHaveBeenCalledWith("/framed/2026/stories")
  })

  it("on the web, leaves the link to the router", () => {
    ;(useSystemContext as jest.Mock).mockReturnValue({ isEigen: false })

    const event = click()

    expect(event.preventDefault).not.toHaveBeenCalled()
    expect(assign).not.toHaveBeenCalled()
  })
})
