import {
  canShareFramedFiles,
  deliverFramedSlideFile,
  makeFramedSlideFile,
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

const pngFile = () => {
  return new File(["png"], "artsy-framed-2026-3.png", { type: "image/png" })
}

describe("makeFramedSlideFile", () => {
  let node: HTMLElement

  beforeEach(() => {
    node = document.createElement("div")
    mockToBlob.mockReset()
    mockToBlob.mockResolvedValue(new Blob(["png"], { type: "image/png" }))
    setNavigator({ userAgent: CHROME_UA })
  })

  it("makes a PNG named after the slide's position", async () => {
    const file = await makeFramedSlideFile({ node, position: 3 })

    expect(file.name).toBe("artsy-framed-2026-3.png")
    expect(file.type).toBe("image/png")
  })

  it("throws when the picture cannot be made", async () => {
    mockToBlob.mockResolvedValue(null)

    await expect(makeFramedSlideFile({ node, position: 1 })).rejects.toThrow()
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

    const pending = makeFramedSlideFile({ node, position: 1 })
    await Promise.resolve()
    expect(mockToBlob).not.toHaveBeenCalled()

    finishDecoding()
    await pending
    expect(mockToBlob).toHaveBeenCalled()
  })

  it("caches images by their full address, query string included", async () => {
    // Resized artworks differ only in their query string; without this every
    // work in the picture became the first one fetched
    await makeFramedSlideFile({ node, position: 1 })

    expect(mockToBlob.mock.calls[0][1]).toMatchObject({
      includeQueryParams: true,
    })
  })

  it("captures twice on Safari", async () => {
    setNavigator({ userAgent: SAFARI_UA })

    await makeFramedSlideFile({ node, position: 1 })

    expect(mockToBlob).toHaveBeenCalledTimes(2)
  })

  it("captures at the slide's own size, without the on-screen scaling", async () => {
    await makeFramedSlideFile({ node, position: 1 })

    const { width, height, style, pixelRatio } = mockToBlob.mock.calls[0][1]
    expect({ width, height, pixelRatio }).toEqual({
      width: 540,
      height: 960,
      pixelRatio: 2,
    })
    expect(style.transform).toBe("none")
  })

  it("passes a filter that drops excluded elements", async () => {
    await makeFramedSlideFile({ node, position: 1 })

    const { filter } = mockToBlob.mock.calls[0][1]
    const excluded = document.createElement("div")
    excluded.dataset.framedShare = "exclude"

    expect(filter(excluded)).toBe(false)
    expect(filter(document.createElement("div"))).toBe(true)
  })
})

describe("deliverFramedSlideFile", () => {
  let click: jest.SpyInstance

  beforeEach(() => {
    jest.useFakeTimers()
    setNavigator({ canShare: undefined, share: undefined })
    URL.createObjectURL = jest.fn(() => "blob:framed")
    URL.revokeObjectURL = jest.fn()
    click = jest
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(() => {})
  })

  afterEach(() => {
    click.mockRestore()
    jest.useRealTimers()
  })

  it("shares the picture when asked to and the browser can share files", async () => {
    const share = jest.fn().mockResolvedValue(undefined)
    setNavigator({ canShare: () => true, share })
    const file = pngFile()

    const result = await deliverFramedSlideFile({ file, method: "share" })

    expect(result).toBe("shared")
    expect(share.mock.calls[0][0].files).toEqual([file])
  })

  it("downloads when the browser cannot share files", async () => {
    const result = await deliverFramedSlideFile({
      file: pngFile(),
      method: "share",
    })

    expect(result).toBe("downloaded")
    expect(click).toHaveBeenCalled()
  })

  it("downloads when asked to, even if the browser can share", async () => {
    const share = jest.fn().mockResolvedValue(undefined)
    setNavigator({ canShare: () => true, share })

    const result = await deliverFramedSlideFile({
      file: pngFile(),
      method: "download",
    })

    expect(result).toBe("downloaded")
    expect(share).not.toHaveBeenCalled()
  })

  it("returns cancelled when the user dismisses the share sheet", async () => {
    setNavigator({
      canShare: () => true,
      share: jest.fn().mockRejectedValue(new DOMException("", "AbortError")),
    })

    await expect(
      deliverFramedSlideFile({ file: pngFile(), method: "share" })
    ).resolves.toBe("cancelled")
  })

  it("downloads instead when Safari refuses to share (no recent tap)", async () => {
    setNavigator({
      canShare: () => true,
      share: jest
        .fn()
        .mockRejectedValue(new DOMException("", "NotAllowedError")),
    })

    const result = await deliverFramedSlideFile({
      file: pngFile(),
      method: "share",
    })

    expect(result).toBe("downloaded")
    expect(click).toHaveBeenCalled()
  })

  describe("where downloading isn't possible (the Artsy app)", () => {
    it("reports a refused share as blocked, without downloading", async () => {
      setNavigator({
        canShare: () => true,
        share: jest
          .fn()
          .mockRejectedValue(new DOMException("", "NotAllowedError")),
      })

      const result = await deliverFramedSlideFile({
        file: pngFile(),
        method: "share",
        canDownload: false,
      })

      expect(result).toBe("blocked")
      expect(click).not.toHaveBeenCalled()
    })

    it("throws when files can't be shared at all", async () => {
      await expect(
        deliverFramedSlideFile({
          file: pngFile(),
          method: "share",
          canDownload: false,
        }),
      ).rejects.toThrow()
      expect(click).not.toHaveBeenCalled()
    })
  })

  it("keeps the download's file around long enough for Safari", async () => {
    await deliverFramedSlideFile({ file: pngFile(), method: "download" })

    expect(URL.revokeObjectURL).not.toHaveBeenCalled()
    jest.advanceTimersByTime(30_000)
    expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:framed")
  })
})

describe("canShareFramedFiles", () => {
  it("knows whether the browser can share image files", () => {
    setNavigator({ canShare: undefined })
    expect(canShareFramedFiles()).toBe(false)

    setNavigator({ canShare: () => true })
    expect(canShareFramedFiles()).toBe(true)
  })
})
