import { act, renderHook } from "@testing-library/react"
import { useFramedStoryNavigation } from "Apps/Framed/hooks/useFramedStoryNavigation"

// Moving on by itself is driven by the progress bar's animation; see
// FramedStories.jest.tsx
describe("useFramedStoryNavigation", () => {
  const setup = (count = 3) => {
    return renderHook(() => {
      return useFramedStoryNavigation({ count })
    })
  }

  it("starts on the first slide, not paused", () => {
    const { result } = setup()

    expect(result.current.index).toBe(0)
    expect(result.current.isPaused).toBe(false)
  })

  it("next and previous move within bounds", () => {
    const { result } = setup(2)

    act(() => result.current.previous())
    expect(result.current.index).toBe(0)

    act(() => result.current.next())
    act(() => result.current.next())
    expect(result.current.index).toBe(1)

    act(() => result.current.previous())
    expect(result.current.index).toBe(0)
  })

  it("a held pause outlasts a passing resume, until it is toggled off", () => {
    const { result } = setup()

    act(() => result.current.toggleHold())
    expect(result.current.isPaused).toBe(true)

    // e.g. the pointer leaving the slide
    act(() => result.current.resume())
    expect(result.current.isPaused).toBe(true)
    expect(result.current.isHeld).toBe(true)

    act(() => result.current.toggleHold())
    expect(result.current.isPaused).toBe(false)
  })

  it("goTo stays within bounds", () => {
    const { result } = setup(3)

    act(() => result.current.goTo(10))
    expect(result.current.index).toBe(2)
  })

  it("pause and resume toggle isPaused without moving", () => {
    const { result } = setup()

    act(() => result.current.pause())
    expect(result.current.isPaused).toBe(true)

    act(() => result.current.resume())
    expect(result.current.isPaused).toBe(false)
    expect(result.current.index).toBe(0)
  })
})
