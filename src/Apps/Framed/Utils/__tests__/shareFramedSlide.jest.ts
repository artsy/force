import {
  canShareFramedFiles,
  shareFramedSlide,
} from "Apps/Framed/Utils/shareFramedSlide"
import { toBlob } from "html-to-image"

jest.mock("html-to-image", () => ({ toBlob: jest.fn() }))

const mockToBlob = toBlob as jest.Mock
const CHROME_UA =
  "Mozilla/5.0 (Macintosh) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36"
const SAFARI_UA =
  "Mozilla/5.0 (iPhone) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"

const setNavigator = (values: Record<string, unknown>) => {
  Object.entries(values).forEach(([key, value]) => {
    Object.defineProperty(window.navigator, key, {
      value,
      configurable: true,
      writable: true,
    })
  })
}

describe("shareFramedSlide", () => {
  let node: HTMLElement

  beforeEach(() => {
    node = document.createElement("div")
    mockToBlob.mockReset()
    mockToBlob.mockResolvedValue(new Blob(["png"], { type: "image/png" }))
    setNavigator({
      userAgent: CHROME_UA,
      canShare: undefined,
      share: undefined,
    })
    URL.createObjectURL = jest.fn(() => "blob:framed")
    URL.revokeObjectURL = jest.fn()
  })

  it("shares the picture when the browser can share files", async () => {
    const share = jest.fn().mockResolvedValue(undefined)
    setNavigator({ canShare: () => true, share })

    const result = await shareFramedSlide({ node, position: 3 })

    expect(result).toBe("shared")
    const [{ files }] = share.mock.calls[0]
    expect(files[0].name).toBe("artsy-framed-2026-3.png")
    expect(files[0].type).toBe("image/png")
  })

  it("downloads when asked to, even if the browser can share", async () => {
    const share = jest.fn().mockResolvedValue(undefined)
    setNavigator({ canShare: () => true, share })
    const click = jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})

    const result = await shareFramedSlide({
      node,
      position: 2,
      method: "download",
    })

    expect(result).toBe("downloaded")
    expect(share).not.toHaveBeenCalled()
    expect(click).toHaveBeenCalled()
    click.mockRestore()
  })

  it("knows whether the browser can share image files", () => {
    setNavigator({ canShare: undefined })
    expect(canShareFramedFiles()).toBe(false)

    setNavigator({ canShare: () => true })
    expect(canShareFramedFiles()).toBe(true)
  })

  it("downloads when the browser cannot share files", async () => {
    const click = jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})

    const result = await shareFramedSlide({ node, position: 1 })

    expect(result).toBe("downloaded")
    expect(URL.createObjectURL).toHaveBeenCalled()
    expect(click).toHaveBeenCalled()
    click.mockRestore()
  })

  it("returns cancelled when the user dismisses the share sheet", async () => {
    setNavigator({
      canShare: () => true,
      share: jest.fn().mockRejectedValue(new DOMException("", "AbortError")),
    })

    await expect(shareFramedSlide({ node, position: 1 })).resolves.toBe(
      "cancelled"
    )
  })

  it("throws when the picture cannot be made", async () => {
    mockToBlob.mockResolvedValue(null)

    await expect(shareFramedSlide({ node, position: 1 })).rejects.toThrow()
  })

  it("waits for slide images before capturing", async () => {
    let finishDecoding = () => {}
    const img = document.createElement("img")
    Object.defineProperty(img, "complete", { value: false })
    img.decode = () => {
      return new Promise<void>(resolve => {
        finishDecoding = resolve
      })
    }
    node.appendChild(img)

    const pending = shareFramedSlide({ node, position: 1 })
    await Promise.resolve()
    expect(mockToBlob).not.toHaveBeenCalled()

    finishDecoding()
    await pending.catch(() => {})
    expect(mockToBlob).toHaveBeenCalled()
  })

  it("captures twice on Safari", async () => {
    setNavigator({ userAgent: SAFARI_UA })
    jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})

    await shareFramedSlide({ node, position: 1 })

    expect(mockToBlob).toHaveBeenCalledTimes(2)
  })

  it("captures at the slide's own size, without the on-screen scaling", async () => {
    jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})

    await shareFramedSlide({ node, position: 1 })

    const { width, height, style } = mockToBlob.mock.calls[0][1]
    expect({ width, height }).toEqual({ width: 540, height: 960 })
    expect(style.transform).toBe("none")
  })

  it("passes a filter that drops excluded elements", async () => {
    jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})

    await shareFramedSlide({ node, position: 1 })

    const { filter, pixelRatio } = mockToBlob.mock.calls[0][1]
    const excluded = document.createElement("div")
    excluded.dataset.framedShare = "exclude"

    expect(pixelRatio).toBe(2)
    expect(filter(excluded)).toBe(false)
    expect(filter(document.createElement("div"))).toBe(true)
  })
})
