import { act, render, screen, within } from "@testing-library/react"
import { FramedStoryFrame } from "Apps/Framed/Components/Stories/FramedStoryFrame"
import { FramedStoryCaptureContext } from "Apps/Framed/Components/Stories/FramedStoryCaptureContext"
import { FRAMED_STORY_SLIDES } from "Apps/Framed/Components/Stories/Slides/framedStorySlides"
import { FramedStoryGalleryWall } from "Apps/Framed/Components/Stories/Slides/FramedStoryGalleryWall"
import { FramedStoryHighlights } from "Apps/Framed/Components/Stories/Slides/FramedStoryHighlights"
import { FramedStoryIntro } from "Apps/Framed/Components/Stories/Slides/FramedStoryIntro"
import { FramedStoryNextYear } from "Apps/Framed/Components/Stories/Slides/FramedStoryNextYear"
import { FramedStoryTopArtist } from "Apps/Framed/Components/Stories/Slides/FramedStoryTopArtist"
import { framed2026 } from "Apps/Framed/framedFixture"

describe("Framed story slides", () => {
  it("intro greets the user and shows three works", () => {
    render(<FramedStoryIntro data={framed2026} />)

    expect(
      screen.getByText(
        `Hi ${framed2026.user.firstName}, here’s your year in art.`
      )
    ).toBeInTheDocument()
    expect(screen.getAllByTestId("framed-story-work")).toHaveLength(3)
  })

  it("the intro, top artist and gallery wall slides wear the ornate frame", () => {
    const framed = [FramedStoryIntro, FramedStoryTopArtist, FramedStoryGalleryWall]

    framed.forEach(Slide => {
      const { unmount } = render(<Slide data={framed2026} />)
      expect(screen.getByTestId("framed-story-ornate-frame")).toBeInTheDocument()
      unmount()
    })

    render(<FramedStoryHighlights data={framed2026} />)
    expect(
      screen.queryByTestId("framed-story-ornate-frame"),
    ).not.toBeInTheDocument()
  })

  it("framed slides start their content well inside the frame’s top border", () => {
    render(<FramedStoryTopArtist data={framed2026} />)

    expect(screen.getByTestId("framed-story-content")).toHaveStyle({
      paddingTop: "130px",
    })
  })

  it("the ornate frame sits centred, below the progress bars and buttons", () => {
    render(<FramedStoryIntro data={framed2026} />)

    expect(screen.getByTestId("framed-story-ornate-frame")).toHaveStyle({
      top: "52px",
      height: "856px",
    })
  })

  it("highlights drops a blank busiest month", () => {
    render(
      <FramedStoryHighlights
        data={{
          ...framed2026,
          user: { ...framed2026.user, busiestMonth: null },
        }}
      />
    )

    expect(screen.queryByText("was your busiest month")).not.toBeInTheDocument()
    expect(
      screen.getByText("artworks viewed, and counting")
    ).toBeInTheDocument()
  })

  it("highlights shows final numbers, not the count-up, while a picture is made", () => {
    render(
      <FramedStoryCaptureContext.Provider value={{ isCapturing: true }}>
        <FramedStoryHighlights
          data={{
            ...framed2026,
            user: { ...framed2026.user, artworksViewed: 1284 },
          }}
        />
      </FramedStoryCaptureContext.Provider>
    )

    expect(screen.queryByTestId("framed-count-up")).not.toBeInTheDocument()
    expect(screen.getByText("1,284")).toBeInTheDocument()
  })

  it("top artist shows the name and nationality", () => {
    const { name, nationality } = framed2026.topArtist!.artist

    render(<FramedStoryTopArtist data={framed2026} />)

    expect(screen.getByText(name)).toBeInTheDocument()
    expect(screen.getByText(nationality!)).toBeInTheDocument()
  })

  it("top artist drops a bracketed alternate name", () => {
    const { topArtist } = framed2026
    render(
      <FramedStoryTopArtist
        data={{
          ...framed2026,
          topArtist: {
            ...topArtist!,
            artist: {
              ...topArtist!.artist,
              name: "Mirinda Kanemitsu (Mirinda 金光)",
            },
          },
        }}
      />
    )

    expect(screen.getByText("Mirinda Kanemitsu")).toBeInTheDocument()
    expect(screen.queryByText(/金光/)).not.toBeInTheDocument()
  })

  it("top artist name gets smaller as it gets longer", () => {
    const renderName = (name: string) => {
      const { topArtist } = framed2026
      const { unmount } = render(
        <FramedStoryTopArtist
          data={{
            ...framed2026,
            topArtist: {
              ...topArtist!,
              artist: { ...topArtist!.artist, name },
            },
          }}
        />
      )
      const size = getComputedStyle(screen.getByText(name)).fontSize
      unmount()
      return size
    }

    expect(renderName("Diambe")).toBe("80px")
    expect(renderName("Tracey Emin")).toBe("64px")
    expect(renderName("Mirinda Kanemitsu")).toBe("48px")
  })

  it("gallery wall caption counts the works shown", () => {
    render(
      <FramedStoryGalleryWall
        data={{
          ...framed2026,
          galleryWall: {
            ...framed2026.galleryWall,
            centerpiece: null,
            commonThread: null,
          },
        }}
      />
    )

    expect(
      screen.getByText("Two works that stayed with you")
    ).toBeInTheDocument()
  })

  it("next year shows Explore Now for Most Loved and marks it excluded from the picture", () => {
    const { container } = render(
      <FramedStoryNextYear
        data={{ ...framed2026, hasPersonalRecommendations: false }}
      />
    )

    const link = screen.getByRole("link", { name: "Explore Now" })
    const excluded = container.querySelector('[data-framed-share="exclude"]')

    expect(link).toHaveAttribute("href", "/collection/most-loved")
    expect(excluded).toContainElement(link)
  })

  it("next year shows up to six works", () => {
    const [first] = framed2026.recommendations
    const recommendations = Array.from({ length: 7 }).map((_, index) => {
      return { ...first, slug: `rec-${index}`, title: `Work ${index}` }
    })

    render(<FramedStoryNextYear data={{ ...framed2026, recommendations }} />)

    expect(screen.getAllByTestId("framed-story-work")).toHaveLength(6)
    expect(screen.getByText("Work 5")).toBeInTheDocument()
    expect(screen.queryByText("Work 6")).not.toBeInTheDocument()
  })

  it("no slide shows a price", () => {
    const priced = {
      ...framed2026,
      recommendations: framed2026.recommendations.map(artwork => {
        return { ...artwork, saleMessage: "US$1,234" }
      }),
    }

    Object.values(FRAMED_STORY_SLIDES).forEach(Slide => {
      const { unmount } = render(<Slide data={priced} />)
      expect(screen.queryByText(/US\$/)).not.toBeInTheDocument()
      unmount()
    })
  })

  it("every slide carries the artsy.net watermark", () => {
    Object.values(FRAMED_STORY_SLIDES).forEach(Slide => {
      const { unmount } = render(<Slide data={framed2026} />)
      expect(screen.getByText("artsy.net")).toBeInTheDocument()
      unmount()
    })
  })

  it("the frame rescales when its container resizes", () => {
    let notify: (entries: Array<{ contentRect: { width: number } }>) => void =
      () => {}
    window.ResizeObserver = jest.fn(callback => {
      notify = callback
      return { observe: jest.fn(), disconnect: jest.fn(), unobserve: jest.fn() }
    }) as any

    render(
      <FramedStoryFrame>
        <span>Slide</span>
      </FramedStoryFrame>
    )

    act(() => {
      notify([{ contentRect: { width: 270 } }])
    })

    const slide = screen.getByTestId("framed-story-slide")
    expect(slide.style.transform).toBe("scale(0.5)")
    expect(within(slide).getByText("Slide")).toBeInTheDocument()
  })
})
