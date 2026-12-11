import { render, screen, within } from "@testing-library/react"
import { FramedApp } from "Apps/Framed/FramedApp"
import { framed2026 } from "Apps/Framed/framedFixture"
import { HeadProvider } from "react-head"

describe("FramedApp", () => {
  const renderApp = () => {
    return render(
      <HeadProvider>
        <FramedApp data={framed2026} />
      </HeadProvider>
    )
  }

  it("renders the headline", () => {
    renderApp()

    expect(
      screen.getByRole("heading", { level: 1, name: /Your 2026\s*Framed/ })
    ).toBeInTheDocument()
  })

  it("renders the top artist with a link to their page", () => {
    renderApp()

    const { name, href } = framed2026.topArtist.artist

    expect(screen.getAllByText(name).length).toBeGreaterThan(0)
    expect(
      screen.getByRole("link", { name: `See ${name}’s Work` })
    ).toHaveAttribute("href", href)
  })

  it("renders 4 gallery wall entries", () => {
    renderApp()

    expect(screen.getAllByTestId("framed-gallery-wall-entry")).toHaveLength(4)
  })

  it("skips blank gallery wall slots", () => {
    render(
      <HeadProvider>
        <FramedApp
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
        <FramedApp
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
        <FramedApp
          data={{ ...framed2026, hasPersonalRecommendations: false }}
        />
      </HeadProvider>
    )

    expect(screen.getByRole("link", { name: "Explore Now" })).toHaveAttribute(
      "href",
      "/collection/most-loved"
    )
  })

  it("hides the rail when there are no recommendations", () => {
    render(
      <HeadProvider>
        <FramedApp data={{ ...framed2026, recommendations: [] }} />
      </HeadProvider>
    )

    expect(
      screen.getByRole("heading", { name: "On to 2027" })
    ).toBeInTheDocument()
    expect(screen.queryByText("Purchase")).not.toBeInTheDocument()
  })
})
