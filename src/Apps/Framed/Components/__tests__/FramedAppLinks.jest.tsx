import { fireEvent, render, screen } from "@testing-library/react"
import { FramedAppLinks } from "Apps/Framed/Components/FramedAppLinks"
import { MockRouter } from "DevTools/MockRouter"
import { RouterLink } from "System/Components/RouterLink"

jest.mock("System/Router/Utils/shouldUpdateScroll", () => ({
  shouldUpdateScroll: () => true,
}))

jest.mock("Components/NavBar/NavBar", () => ({
  NavBar: () => "NavBar",
}))

jest.mock("Utils/Hooks/useAuthValidation")

describe("FramedAppLinks", () => {
  const originalLocation = window.location
  const assign = jest.fn()

  beforeEach(() => {
    assign.mockReset()
    Object.defineProperty(window, "location", {
      value: { ...originalLocation, assign },
      writable: true,
    })
  })

  afterEach(() => {
    Object.defineProperty(window, "location", {
      value: originalLocation,
      writable: true,
    })
  })

  const renderPage = ({ isEigen }: { isEigen: boolean }) => {
    render(
      <MockRouter
        initialRoute="/framed/2026"
        context={{ isEigen }}
        routes={[
          {
            path: "framed/2026",
            Component: () => {
              return (
                <FramedAppLinks>
                  <RouterLink to="/artist/banksy">Banksy</RouterLink>
                  <RouterLink to="/artist/banksy" target="_blank">
                    Banksy in a new tab
                  </RouterLink>
                  <a href="#wall">Gallery wall</a>
                  <a href="https://www.instagram.com/artsy">Instagram</a>
                </FramedAppLinks>
              )
            },
          },
          {
            path: "artist/:artistID",
            Component: () => {
              return <div>Artist page</div>
            },
          },
        ]}
      />,
    )
  }

  it("in the app, loads Artsy links as pages so the app can open its own screens", async () => {
    renderPage({ isEigen: true })

    fireEvent.click(await screen.findByText("Banksy"))

    expect(assign).toHaveBeenCalledWith(
      `${originalLocation.origin}/artist/banksy`,
    )
    expect(screen.queryByText("Artist page")).not.toBeInTheDocument()
  })

  it("leaves new-tab, in-page and outside links alone", async () => {
    renderPage({ isEigen: true })

    fireEvent.click(await screen.findByText("Banksy in a new tab"))
    fireEvent.click(screen.getByText("Gallery wall"))
    fireEvent.click(screen.getByText("Instagram"))

    expect(assign).not.toHaveBeenCalled()
  })

  it("on the web, loads Artsy links as pages too", async () => {
    renderPage({ isEigen: false })

    fireEvent.click(await screen.findByText("Banksy"))

    expect(assign).toHaveBeenCalledWith(
      `${originalLocation.origin}/artist/banksy`,
    )
    expect(screen.queryByText("Artist page")).not.toBeInTheDocument()
  })
})
