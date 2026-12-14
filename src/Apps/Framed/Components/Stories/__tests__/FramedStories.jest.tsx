import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { FramedStories } from "Apps/Framed/Components/Stories/FramedStories"
import {
  canShareFramedFiles,
  shareFramedSlide,
} from "Apps/Framed/Utils/shareFramedSlide"
import { framed2026 } from "Apps/Framed/framedFixture"

jest.mock("Apps/Framed/Utils/shareFramedSlide", () => ({
  canShareFramedFiles: jest.fn(),
  shareFramedSlide: jest.fn(),
}))

const mockSendToast = jest.fn()
jest.mock("@artsy/palette", () => ({
  ...jest.requireActual("@artsy/palette"),
  useToasts: () => ({ sendToast: mockSendToast }),
}))

const mockShare = shareFramedSlide as jest.Mock
const mockCanShare = canShareFramedFiles as jest.Mock
const SHARE_BUTTON = { name: "Share or download this slide" }

const openShareMenu = () => {
  fireEvent.click(screen.getByRole("button", SHARE_BUTTON))
}

const currentPosition = () => {
  return screen.getByTestId("framed-stories").dataset.position
}

describe("FramedStories", () => {
  beforeEach(() => {
    mockShare.mockReset()
    mockShare.mockResolvedValue("shared")
    mockCanShare.mockReturnValue(true)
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

  it("the share button offers Share and Download", () => {
    render(<FramedStories data={framed2026} />)

    openShareMenu()

    expect(screen.getByRole("button", { name: "Share…" })).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Download image" })
    ).toBeInTheDocument()
  })

  it("only offers Download when the browser can’t share images", () => {
    mockCanShare.mockReturnValue(false)
    render(<FramedStories data={framed2026} />)

    openShareMenu()

    expect(screen.queryByRole("button", { name: "Share…" })).toBeNull()
    expect(
      screen.getByRole("button", { name: "Download image" })
    ).toBeInTheDocument()
  })

  it("Download saves the current slide", async () => {
    render(<FramedStories data={framed2026} />)

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }))
    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Download image" }))

    expect(mockShare).toHaveBeenCalledWith(
      expect.objectContaining({ position: 2, method: "download" })
    )
    await waitFor(() => {
      expect(screen.getByRole("button", SHARE_BUTTON)).toBeEnabled()
    })
  })

  it("Share opens the share sheet with the current slide", async () => {
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Share…" }))

    expect(mockShare).toHaveBeenCalledWith(
      expect.objectContaining({ position: 1, method: "share" })
    )
    await waitFor(() => {
      expect(screen.getByRole("button", SHARE_BUTTON)).toBeEnabled()
    })
  })

  it("uses bigger share and close icons", () => {
    render(<FramedStories data={framed2026} />)

    const shareIcon = screen
      .getByRole("button", SHARE_BUTTON)
      .querySelector("svg")
    const closeIcon = screen
      .getByRole("link", { name: "Close" })
      .querySelector("svg")

    // The icons draw their SVG at 100% inside a box of the given size
    expect(getComputedStyle(shareIcon!.parentElement!).width).toBe("24px")
    expect(getComputedStyle(closeIcon!.parentElement!).width).toBe("24px")
  })

  it("has no Share your year button on the last slide", () => {
    render(<FramedStories data={framed2026} />)

    Array.from({ length: 5 }).forEach(() => {
      fireEvent.keyDown(window, { key: "ArrowRight" })
    })

    expect(currentPosition()).toBe("6")
    expect(
      screen.queryByRole("button", { name: "Share your year" })
    ).not.toBeInTheDocument()
  })

  it("ignores the share button while a picture is being made", () => {
    mockShare.mockReturnValue(new Promise(() => {}))
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Download image" }))
    openShareMenu()

    expect(screen.getByRole("button", SHARE_BUTTON)).toBeDisabled()
    expect(screen.queryByRole("button", { name: "Download image" })).toBeNull()
    expect(mockShare).toHaveBeenCalledTimes(1)
  })

  it("shows a toast when the picture can’t be made", async () => {
    mockShare.mockRejectedValue(new Error("capture failed"))
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Download image" }))

    await waitFor(() => {
      expect(mockSendToast).toHaveBeenCalledWith(
        expect.objectContaining({
          variant: "error",
          message: "Sorry, we couldn’t make your picture. Please try again.",
        })
      )
    })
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
      "/framed/2026"
    )
  })
})
