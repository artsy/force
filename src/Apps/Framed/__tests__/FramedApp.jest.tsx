import { render, screen } from "@testing-library/react"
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
      screen.getByRole("heading", { level: 1, name: /Your 2026,\s*Framed/ })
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
})
