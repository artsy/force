import { act, renderHook } from "@testing-library/react"
import { useFramedStoryNavigation } from "Apps/Framed/hooks/useFramedStoryNavigation"

describe("useFramedStoryNavigation", () => {
  beforeEach(() => {
    jest.useFakeTimers()
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  const setup = (count = 3) => {
    return renderHook(() => {
      return useFramedStoryNavigation({ count })
    })
  }

  it("starts on the first slide", () => {
    const { result } = setup()

    expect(result.current.index).toBe(0)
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

  it("advances on its own after 6 seconds", () => {
    const { result } = setup()

    act(() => {
      jest.advanceTimersByTime(6000)
    })

    expect(result.current.index).toBe(1)
  })

  it("does not advance while paused", () => {
    const { result } = setup()

    act(() => result.current.pause())
    act(() => {
      jest.advanceTimersByTime(12000)
    })

    expect(result.current.isPaused).toBe(true)
    expect(result.current.index).toBe(0)
  })

  it("never advances past the last slide", () => {
    const { result } = setup()

    act(() => result.current.goTo(2))
    act(() => {
      jest.advanceTimersByTime(6000)
    })

    expect(result.current.index).toBe(2)
  })
})
