import { act, render, screen } from "@testing-library/react"
import { FramedCountUp } from "Apps/Framed/Components/FramedCountUp"

describe("FramedCountUp", () => {
  const originalObserver = window.IntersectionObserver

  afterEach(() => {
    window.IntersectionObserver = originalObserver
    jest.useRealTimers()
  })

  it("shows “<10” and month names as they are", () => {
    render(
      <>
        <FramedCountUp display="<10" />
        <FramedCountUp display="October" />
      </>
    )

    expect(screen.getByText("<10")).toBeInTheDocument()
    expect(screen.getByText("October")).toBeInTheDocument()
  })

  it("keeps the final number in the layout so the columns don't move", () => {
    render(<FramedCountUp display="1,284" />)

    // Once for screen readers, once (hidden) to hold the width
    expect(screen.getAllByText("1,284")).toHaveLength(2)
  })

  it("shows the final number when IntersectionObserver is unavailable", () => {
    // @ts-expect-error -- simulating a browser without IntersectionObserver
    delete window.IntersectionObserver

    render(<FramedCountUp display="1,284" />)

    expect(screen.getByTestId("framed-count-up")).toHaveTextContent("1,284")
  })

  it("counts up to the number once it scrolls into view", () => {
    jest.useFakeTimers()
    let onIntersect: IntersectionObserverCallback = () => {}

    window.IntersectionObserver = jest.fn(callback => {
      onIntersect = callback
      return { observe: jest.fn(), disconnect: jest.fn() }
    }) as unknown as typeof IntersectionObserver

    render(<FramedCountUp display="1,284" />)

    expect(screen.getByTestId("framed-count-up")).toHaveTextContent("0")

    act(() => {
      onIntersect(
        [{ isIntersecting: true } as IntersectionObserverEntry],
        {} as IntersectionObserver
      )
      jest.advanceTimersByTime(2000)
    })

    expect(screen.getByTestId("framed-count-up")).toHaveTextContent("1,284")
  })
})
