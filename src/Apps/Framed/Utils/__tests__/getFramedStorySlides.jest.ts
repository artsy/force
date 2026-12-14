import { getFramedStorySlides } from "Apps/Framed/Utils/getFramedStorySlides"
import { framed2026 } from "Apps/Framed/framedFixture"

describe("getFramedStorySlides", () => {
  it("returns all six slides in order", () => {
    expect(getFramedStorySlides(framed2026)).toEqual([
      "intro",
      "highlights",
      "topArtist",
      "freshDiscoveries",
      "galleryWall",
      "nextYear",
    ])
  })

  it("skips the top artist slide when there is no top artist", () => {
    const slides = getFramedStorySlides({ ...framed2026, topArtist: null })

    expect(slides).not.toContain("topArtist")
  })

  it("skips fresh discoveries when there are no new artists", () => {
    const slides = getFramedStorySlides({
      ...framed2026,
      freshDiscoveries: [],
    })

    expect(slides).not.toContain("freshDiscoveries")
  })

  it("skips the gallery wall when every slot is empty", () => {
    const slides = getFramedStorySlides({
      ...framed2026,
      galleryWall: {
        firstDiscovery: null,
        newestAddition: null,
        centerpiece: null,
        commonThread: null,
      },
    })

    expect(slides).not.toContain("galleryWall")
  })

  it("keeps the next year slide with no recommendations", () => {
    const slides = getFramedStorySlides({ ...framed2026, recommendations: [] })

    expect(slides[slides.length - 1]).toBe("nextYear")
  })
})
