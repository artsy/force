import { ContextModule } from "@artsy/cohesion"
import { fireEvent, render, screen, within } from "@testing-library/react"
import { FramedPage } from "Apps/Framed/Components/FramedPage"
import { framed2026 } from "Apps/Framed/framedFixture"
import { useFramedTracking } from "Apps/Framed/hooks/useFramedTracking"
import { HeadProvider } from "react-head"

jest.mock("Apps/Framed/hooks/useFramedTracking")

const trackClickedShareButton = jest.fn()
;(useFramedTracking as jest.Mock).mockImplementation(() => ({
  trackClickedShareButton,
  trackSharedSlide: jest.fn(),
}))

describe("FramedPage", () => {
  const renderApp = () => {
    return render(
      <HeadProvider>
        <FramedPage data={framed2026} />
      </HeadProvider>
    )
  }

  const linkOf = (image: HTMLElement) => {
    return image.closest("a")?.getAttribute("href")
  }

  it("links artwork images to their artwork pages", () => {
    renderApp()

    // The same work can sit in the header and on the gallery wall
    const lam = screen.getAllByAltText("Animaux fantastiques by Wifredo Lam")
    expect(lam.length).toBeGreaterThan(1)
    lam.forEach(image => {
      expect(linkOf(image)).toBe("/artwork/wifredo-lam-animaux-fantastiques")
    })

    expect(linkOf(screen.getByAltText("Eurydice by Leonor Fini"))).toBe(
      "/artwork/leonor-fini-eurydice"
    )
  })

  it("links the artist section images to the artists’ pages", () => {
    renderApp()

    const { artist, featureArtwork } = framed2026.topArtist!
    const topArtistImage = screen.getByAltText(
      `${featureArtwork!.title} by ${featureArtwork!.artistNames}`
    )

    expect(linkOf(topArtistImage)).toBe(artist.href)
    expect(linkOf(screen.getByAltText("Artwork by Wifredo Lam"))).toBe(
      "/artist/wifredo-lam"
    )
  })

  it("leaves out the app store and footer sections", () => {
    renderApp()

    expect(
      screen.queryByText("Get the app, get the art.")
    ).not.toBeInTheDocument()
    expect(screen.queryByText("Update Preferences")).not.toBeInTheDocument()
  })

  it("puts the highlights line under the stats in two lines", () => {
    renderApp()

    const line = screen.getByText(
      /Any time spent with art is time well spent\./
    )

    expect(line).toHaveTextContent(
      "Any time spent with art is time well spent.Take a closer look at the highlights."
    )
    expect(line.querySelector("br")).not.toBeNull()
  })

  it("links to the shareable story cards", () => {
    renderApp()

    const link = screen.getByRole("link", { name: "Share Your Year" })

    expect(link).toHaveAttribute("href", "/framed/2026/stories")
    expect(link.querySelector("svg")).not.toBeNull()
  })

  it("offers sharing in the header too, inside the frame", () => {
    renderApp()

    const header = screen.getByRole("heading", { level: 1 }).closest("section")
    const link = within(header as HTMLElement).getByRole("link", {
      name: "Share on Social",
    })

    expect(link).toHaveAttribute("href", "/framed/2026/stories")
    expect(link.querySelector("svg")).not.toBeNull()
  })

  it("tracks which share button was clicked", () => {
    renderApp()

    fireEvent.click(screen.getByRole("link", { name: "Share on Social" }))
    expect(trackClickedShareButton).toHaveBeenLastCalledWith(
      ContextModule.framedHeader,
    )

    fireEvent.click(screen.getByRole("link", { name: "Share Your Year" }))
    expect(trackClickedShareButton).toHaveBeenLastCalledWith(
      ContextModule.framedClosing,
    )
  })

  it("the header frame is cut into pieces so it can grow taller", () => {
    renderApp()

    const header = screen.getByRole("heading", { level: 1 }).closest("section")
    const frame = within(header as HTMLElement).getByTestId(
      "framed-hero-ornate-frame",
    )

    // Corners and ornaments keep their shape as images; the plain rules are
    // backgrounds sized to their cell, which Safari won't let overflow
    expect(frame.querySelectorAll("img")).toHaveLength(8)
    expect(frame.querySelectorAll("[data-rule]")).toHaveLength(8)
  })

  it("renders the headline", () => {
    renderApp()

    expect(
      screen.getByRole("heading", { level: 1, name: /Your 2026\s*Framed/ })
    ).toBeInTheDocument()
  })

  it("renders the top artist with a link to their page", () => {
    renderApp()

    const { name, href } = framed2026.topArtist!.artist

    expect(screen.getAllByText(name).length).toBeGreaterThan(0)
    expect(
      screen.getByRole("link", { name: `See ${name}’s Work` })
    ).toHaveAttribute("href", href)
  })

  it("hides the top-artist panel when there is no top artist", () => {
    render(
      <HeadProvider>
        <FramedPage data={{ ...framed2026, topArtist: null }} />
      </HeadProvider>
    )

    expect(
      screen.queryByText("Your Top Artist of 2026")
    ).not.toBeInTheDocument()
    expect(screen.getByText("Fresh Discoveries")).toBeInTheDocument()
  })

  it("greets the user without a name when the export has none", () => {
    render(
      <HeadProvider>
        <FramedPage
          data={{
            ...framed2026,
            user: { ...framed2026.user, firstName: null },
          }}
        />
      </HeadProvider>
    )

    expect(screen.getByText("Hi, here’s your year in art.")).toBeInTheDocument()
  })

  it("renders 4 gallery wall entries", () => {
    renderApp()

    expect(screen.getAllByTestId("framed-gallery-wall-entry")).toHaveLength(4)
  })

  it("skips blank gallery wall slots", () => {
    render(
      <HeadProvider>
        <FramedPage
          data={{
            ...framed2026,
            galleryWall: { ...framed2026.galleryWall, commonThread: null },
          }}
        />
      </HeadProvider>
    )

    expect(screen.getAllByTestId("framed-gallery-wall-entry")).toHaveLength(3)
    expect(screen.queryByText("The common thread:")).not.toBeInTheDocument()
  })

  it("shows “See It Again” and no price for a sold work", () => {
    const sold = {
      ...framed2026.galleryWall.firstDiscovery!,
      isSold: true,
      isForSale: false,
      saleMessage: "US$1,234",
    }

    render(
      <HeadProvider>
        <FramedPage
          data={{
            ...framed2026,
            galleryWall: { ...framed2026.galleryWall, firstDiscovery: sold },
          }}
        />
      </HeadProvider>
    )

    const [firstEntry] = screen.getAllByTestId("framed-gallery-wall-entry")

    expect(within(firstEntry).queryByText("US$1,234")).not.toBeInTheDocument()
    expect(within(firstEntry).getByText("See It Again")).toBeInTheDocument()
    expect(within(firstEntry).queryByText("Shop Now")).not.toBeInTheDocument()
  })

  it("shows “Explore Now” linking to Most Loved when no recommendation is personal", () => {
    render(
      <HeadProvider>
        <FramedPage
          data={{ ...framed2026, hasPersonalRecommendations: false }}
        />
      </HeadProvider>
    )

    expect(screen.getByRole("link", { name: "Explore Now" })).toHaveAttribute(
      "href",
      "/collection/most-loved"
    )
  })

  it("shows only three works in On to 2027, even when given six", () => {
    const [first] = framed2026.recommendations
    const recommendations = Array.from({ length: 6 }).map((_, index) => {
      return { ...first, slug: `rec-${index}`, title: `Work ${index}` }
    })

    render(
      <HeadProvider>
        <FramedPage data={{ ...framed2026, recommendations }} />
      </HeadProvider>
    )

    expect(screen.getByText("Work 2")).toBeInTheDocument()
    expect(screen.queryByText("Work 3")).not.toBeInTheDocument()
  })

  it("hides the rail when there are no recommendations", () => {
    render(
      <HeadProvider>
        <FramedPage data={{ ...framed2026, recommendations: [] }} />
      </HeadProvider>
    )

    expect(
      screen.getByRole("heading", { name: "On to 2027" })
    ).toBeInTheDocument()
    expect(screen.queryByText("Purchase")).not.toBeInTheDocument()
  })
})
