import { act, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { FramedStories } from "Apps/Framed/Components/Stories/FramedStories"
import {
  canShareFramedFiles,
  deliverFramedSlideFile,
  makeFramedSlideFile,
} from "Apps/Framed/Utils/shareFramedSlide"
import { framed2026 } from "Apps/Framed/framedFixture"
import { SystemContextProvider } from "System/Contexts/SystemContext"

jest.mock("Apps/Framed/hooks/useFramedTracking", () => ({
  useFramedTracking: () => ({
    trackClickedShareButton: jest.fn(),
    trackSharedSlide: mockTrackSharedSlide,
  }),
}))

const mockTrackSharedSlide = jest.fn()

jest.mock("Apps/Framed/Utils/shareFramedSlide", () => ({
  canShareFramedFiles: jest.fn(),
  deliverFramedSlideFile: jest.fn(),
  makeFramedSlideFile: jest.fn(),
}))

const mockSendToast = jest.fn()
jest.mock("@artsy/palette", () => ({
  ...jest.requireActual("@artsy/palette"),
  useToasts: () => ({ sendToast: mockSendToast }),
}))

const mockMake = makeFramedSlideFile as jest.Mock
const mockDeliver = deliverFramedSlideFile as jest.Mock
const mockCanShare = canShareFramedFiles as jest.Mock
const SHARE_BUTTON = { name: "Share or download this slide" }
const PICTURE = new File(["png"], "artsy-framed-2026-1.png", {
  type: "image/png",
})

const currentPosition = () => {
  return screen.getByTestId("framed-stories").dataset.position
}

const openShareMenu = () => {
  fireEvent.click(screen.getByRole("button", SHARE_BUTTON))
}

const waitForShareToFinish = async () => {
  await waitFor(() => {
    expect(screen.getByRole("button", SHARE_BUTTON)).toBeEnabled()
  })
}

describe("FramedStories", () => {
  beforeEach(() => {
    mockMake.mockReset()
    mockMake.mockResolvedValue(PICTURE)
    mockDeliver.mockReset()
    mockTrackSharedSlide.mockReset()
    mockDeliver.mockResolvedValue("shared")
    mockCanShare.mockReturnValue(true)
    mockSendToast.mockReset()
    jest.spyOn(console, "error").mockImplementation(() => {})
  })

  it("on the web, shows a close link back to the page", () => {
    render(<FramedStories data={framed2026} />)

    expect(screen.getByRole("link", { name: "Close" })).toHaveAttribute(
      "href",
      "/framed/2026",
    )
  })

  it("in the app, leaves closing to the app’s modal", () => {
    render(
      <SystemContextProvider isEigen>
        <FramedStories data={framed2026} />
      </SystemContextProvider>,
    )

    expect(
      screen.queryByRole("link", { name: "Close" }),
    ).not.toBeInTheDocument()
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

  describe("in the Artsy app", () => {
    const APP_SHARE_BUTTON = { name: "Share this slide" }

    const renderInApp = () => {
      return render(
        <SystemContextProvider isEigen>
          <FramedStories data={framed2026} />
        </SystemContextProvider>,
      )
    }

    // Long enough for the slide's animations to finish and the picture to be made
    const letTheSlideSettle = async () => {
      await act(async () => {
        jest.advanceTimersByTime(1500)
      })
      await act(async () => {})
    }

    beforeEach(() => {
      jest.useFakeTimers()
    })

    afterEach(() => {
      jest.useRealTimers()
    })

    it("makes the slide’s picture once its animations have finished", async () => {
      renderInApp()

      expect(mockMake).not.toHaveBeenCalled()
      await letTheSlideSettle()
      expect(mockMake).toHaveBeenCalledTimes(1)
    })

    it("opens the share sheet straight from the tap, with no menu", async () => {
      renderInApp()
      await letTheSlideSettle()

      await act(async () => {
        fireEvent.click(screen.getByRole("button", APP_SHARE_BUTTON))
      })

      expect(mockDeliver).toHaveBeenCalledWith({
        file: PICTURE,
        method: "share",
        canDownload: false,
      })
      expect(
        screen.queryByRole("button", { name: "Download image" }),
      ).not.toBeInTheDocument()
      expect(mockTrackSharedSlide).toHaveBeenCalledWith("shared")
    })

    it("shares as soon as the picture is ready when tapped early", async () => {
      renderInApp()

      await act(async () => {
        fireEvent.click(screen.getByRole("button", APP_SHARE_BUTTON))
      })

      await waitFor(() => {
        expect(mockDeliver).toHaveBeenCalledWith({
          file: PICTURE,
          method: "share",
          canDownload: false,
        })
      })
    })

    it("asks for a second tap when the share sheet couldn’t open", async () => {
      mockDeliver.mockResolvedValue("blocked")
      renderInApp()
      await letTheSlideSettle()

      await act(async () => {
        fireEvent.click(screen.getByRole("button", APP_SHARE_BUTTON))
      })

      expect(mockSendToast).toHaveBeenCalledWith({
        variant: "message",
        message: "Your picture is ready. Tap share again.",
      })
    })
  })

  it("a pause button stops the slides until it is pressed again", () => {
    render(<FramedStories data={framed2026} />)

    const button = screen.getByRole("button", { name: "Pause slides" })
    const fill = () => screen.getByTestId("framed-stories-progress-fill")
    expect(button).toHaveAttribute("aria-pressed", "false")

    fireEvent.click(button)
    expect(button).toHaveAttribute("aria-pressed", "true")
    expect(fill()).toHaveAttribute("data-paused", "true")

    // Moving the mouse off the slide doesn't undo it
    fireEvent.mouseLeave(screen.getByTestId("framed-stories-slide-area"))
    expect(fill()).toHaveAttribute("data-paused", "true")

    fireEvent.click(button)
    expect(fill()).toHaveAttribute("data-paused", "false")
  })

  it("stays paused while the share menu is open, whatever the pointer does", () => {
    mockMake.mockReturnValue(new Promise(() => {}))
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    const area = screen.getByTestId("framed-stories-slide-area")
    // Tapping “Share…” fires pointerup and pointerleave before the click
    fireEvent.pointerUp(area)
    fireEvent.pointerLeave(area)
    fireEvent.mouseLeave(area)

    expect(screen.getByTestId("framed-stories-progress-fill")).toHaveAttribute(
      "data-paused",
      "true",
    )
  })

  it("Space pauses and resumes the slides", () => {
    render(<FramedStories data={framed2026} />)

    const button = screen.getByRole("button", { name: "Pause slides" })

    fireEvent.keyDown(window, { key: " " })
    expect(button).toHaveAttribute("aria-pressed", "true")

    fireEvent.keyDown(window, { key: " " })
    expect(button).toHaveAttribute("aria-pressed", "false")
  })

  it("moves on when the current slide's bar finishes filling", () => {
    render(<FramedStories data={framed2026} />)

    fireEvent.animationEnd(screen.getByTestId("framed-stories-progress-fill"))

    expect(currentPosition()).toBe("2")
  })

  it("has no filling bar on the last slide, which doesn't move on", () => {
    render(<FramedStories data={framed2026} />)

    Array.from({ length: 5 }).forEach(() => {
      fireEvent.keyDown(window, { key: "ArrowRight" })
    })

    expect(currentPosition()).toBe("6")
    expect(screen.queryByTestId("framed-stories-progress-fill")).toBeNull()
  })

  it("the share button offers Share and Download", () => {
    render(<FramedStories data={framed2026} />)

    openShareMenu()

    expect(screen.getByRole("button", { name: "Share…" })).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Download image" }),
    ).toBeInTheDocument()
  })

  it("only offers Download when the browser can’t share images", () => {
    mockCanShare.mockReturnValue(false)
    render(<FramedStories data={framed2026} />)

    openShareMenu()

    expect(screen.queryByRole("button", { name: "Share…" })).toBeNull()
    expect(
      screen.getByRole("button", { name: "Download image" }),
    ).toBeInTheDocument()
  })

  it("starts making the picture as soon as the menu opens", () => {
    render(<FramedStories data={framed2026} />)

    fireEvent.click(screen.getByRole("button", { name: "Next slide" }))
    openShareMenu()

    expect(mockMake).toHaveBeenCalledTimes(1)
    expect(mockMake).toHaveBeenCalledWith(
      expect.objectContaining({ position: 2 }),
    )
    expect(mockDeliver).not.toHaveBeenCalled()
  })

  it("Share hands the ready picture to the share sheet", async () => {
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Share…" }))

    await waitFor(() => {
      expect(mockDeliver).toHaveBeenCalledWith({
        file: PICTURE,
        method: "share",
      })
    })
    expect(mockMake).toHaveBeenCalledTimes(1)
    await waitForShareToFinish()
  })

  it("Download saves the picture of the current slide", async () => {
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Download image" }))

    await waitFor(() => {
      expect(mockDeliver).toHaveBeenCalledWith({
        file: PICTURE,
        method: "download",
      })
    })
    await waitForShareToFinish()
  })

  it("tracks how the slide was shared once it’s done", async () => {
    mockDeliver.mockResolvedValue("downloaded")
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Download image" }))
    await waitForShareToFinish()

    expect(mockTrackSharedSlide).toHaveBeenCalledWith("downloaded")
  })

  it("tracks nothing when the picture can’t be made", async () => {
    mockMake.mockRejectedValue(new Error("no picture"))
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Download image" }))
    await waitForShareToFinish()

    expect(mockTrackSharedSlide).not.toHaveBeenCalled()
  })

  it("closing the menu without choosing shares nothing", () => {
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    openShareMenu()

    expect(screen.queryByRole("button", { name: "Download image" })).toBeNull()
    expect(mockDeliver).not.toHaveBeenCalled()
  })

  it("ignores the share button while a picture is being delivered", () => {
    mockDeliver.mockReturnValue(new Promise(() => {}))
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Download image" }))
    openShareMenu()

    expect(screen.getByRole("button", SHARE_BUTTON)).toBeDisabled()
    expect(screen.queryByRole("button", { name: "Download image" })).toBeNull()
  })

  it("shows a toast when the picture can’t be made", async () => {
    mockMake.mockRejectedValue(new Error("capture failed"))
    render(<FramedStories data={framed2026} />)

    openShareMenu()
    fireEvent.click(screen.getByRole("button", { name: "Download image" }))

    await waitFor(() => {
      expect(mockSendToast).toHaveBeenCalledWith(
        expect.objectContaining({
          variant: "error",
          message: "Sorry, we couldn’t make your picture. Please try again.",
        }),
      )
    })
    expect(mockDeliver).not.toHaveBeenCalled()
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

    expect(
      screen.queryByRole("button", { name: "Share your year" }),
    ).not.toBeInTheDocument()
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
      "/framed/2026",
    )
  })
})
