import { fireEvent, render, screen } from "@testing-library/react"
import { FramedStories } from "Apps/Framed/Components/Stories/FramedStories"
import { shareFramedSlide } from "Apps/Framed/Utils/shareFramedSlide"
import { framed2026 } from "Apps/Framed/framedFixture"

jest.mock("Apps/Framed/Utils/shareFramedSlide", () => ({
  shareFramedSlide: jest.fn(),
}))

const mockSendToast = jest.fn()
jest.mock("@artsy/palette", () => ({
  ...jest.requireActual("@artsy/palette"),
  useToasts: () => ({ sendToast: mockSendToast }),
}))

const mockShare = shareFramedSlide as jest.Mock

const currentPosition = () => {
  return screen.getByTestId("framed-stories").dataset.position
}

describe("FramedStories", () => {
  beforeEach(() => {
    mockShare.mockReset()
    mockShare.mockResolvedValue("shared")
    mockSendToast.mockReset()
    jest.spyOn(console, "error").mockImplementation(() => {})
  })

  it("shows the first slide and one progress bar per slide", () => {
    render(<FramedStories data={framed2026} />)

    expect(currentPosition()).toBe("1")
    expect(screen.getAllByTestId("framed-stories-progress-bar")).toHaveLength(6)
  })

  it("the right side goes forward and the left side goes back", () => {
    render(<FramedStories data={framed2026} />)

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }))
    expect(currentPosition()).toBe("2")

    fireEvent.click(screen.getByRole("button", { name: "Previous slide" }))
    expect(currentPosition()).toBe("1")
  })

  it("arrow keys move between slides", () => {
    render(<FramedStories data={framed2026} />)

    fireEvent.keyDown(window, { key: "ArrowRight" })
    fireEvent.keyDown(window, { key: "ArrowRight" })
    expect(currentPosition()).toBe("3")

    fireEvent.keyDown(window, { key: "ArrowLeft" })
    expect(currentPosition()).toBe("2")
  })

  it("share captures the current slide at its position", async () => {
    render(<FramedStories data={framed2026} />)

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }))
    fireEvent.click(screen.getByRole("button", { name: "Share this slide" }))

    expect(mockShare).toHaveBeenCalledWith(
      expect.objectContaining({ position: 2 })
    )
    await screen.findByRole("button", { name: "Share this slide" })
  })

  it("Share your year shares the intro slide", async () => {
    render(<FramedStories data={framed2026} />)

    Array.from({ length: 5 }).forEach(() => {
      fireEvent.keyDown(window, { key: "ArrowRight" })
    })
    fireEvent.click(screen.getByRole("button", { name: "Share your year" }))

    expect(mockShare).toHaveBeenCalledWith(
      expect.objectContaining({ position: 1 })
    )
    const [{ node }] = mockShare.mock.calls[0]
    expect(node).toHaveTextContent("here’s your year in art.")
    await screen.findByRole("button", { name: "Share this slide" })
  })

  it("ignores a second share tap while sharing", () => {
    mockShare.mockReturnValue(new Promise(() => {}))
    render(<FramedStories data={framed2026} />)

    const share = screen.getByRole("button", { name: "Share this slide" })
    fireEvent.click(share)
    fireEvent.click(share)

    expect(mockShare).toHaveBeenCalledTimes(1)
  })

  it("shows a toast when the picture can’t be made", async () => {
    mockShare.mockRejectedValue(new Error("capture failed"))
    render(<FramedStories data={framed2026} />)

    fireEvent.click(screen.getByRole("button", { name: "Share this slide" }))
    await screen.findByRole("button", { name: "Share this slide" })

    expect(mockSendToast).toHaveBeenCalledWith(
      expect.objectContaining({
        variant: "error",
        message: "Sorry, we couldn’t make your picture. Please try again.",
      })
    )
  })

  it("uses white controls on dark slides and black ones on light slides", () => {
    render(<FramedStories data={framed2026} />)
    const controls = () => screen.getByTestId("framed-stories-controls")

    // 1 intro (dark), 2 highlights (cream)
    expect(controls()).toHaveAttribute("data-color", "mono0")
    fireEvent.keyDown(window, { key: "ArrowRight" })
    expect(controls()).toHaveAttribute("data-color", "mono100")
  })

  it("close links to the scrolling page", () => {
    render(<FramedStories data={framed2026} />)

    expect(screen.getByRole("link", { name: "Close" })).toHaveAttribute(
      "href",
      "/framed/2026?view=page"
    )
  })
})
