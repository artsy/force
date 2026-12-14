import { fireEvent, screen } from "@testing-library/react"
import { FramedApp } from "Apps/Framed/FramedApp"
import { setupTestWrapperTL } from "DevTools/setupTestWrapperTL"
import type { FramedAppTestQuery } from "__generated__/FramedAppTestQuery.graphql"
import { HeadProvider } from "react-head"
import { graphql } from "react-relay"

jest.unmock("react-relay")

const { renderWithRelay } = setupTestWrapperTL<FramedAppTestQuery>({
  Component: ({ me }) => {
    return (
      <HeadProvider>
        <FramedApp framed={me!.framed!} />
      </HeadProvider>
    )
  },
  query: graphql`
    query FramedAppTestQuery @relay_test_operation {
      me {
        framed(year: 2026) {
          ...FramedApp_framed
        }
      }
    }
  `,
})

const artwork = (overrides = {}) => {
  return {
    slug: "kusama-pumpkin",
    title: "Pumpkin",
    artistNames: "Yayoi Kusama",
    href: "/artwork/kusama-pumpkin",
    image: null,
    ...overrides,
  }
}

const artist = (overrides = {}) => {
  return {
    slug: "yayoi-kusama",
    name: "Yayoi Kusama",
    nationality: "Japanese",
    href: "/artist/yayoi-kusama",
    coverArtwork: artwork(),
    ...overrides,
  }
}

const framed = (overrides = {}) => {
  return {
    firstName: "Maya",
    topMedium: "photography",
    hasPersonalRecommendations: true,
    stats: {
      artworksViewed: "1,284",
      artistsEngaged: "163",
      activeDays: "<30",
      busiestMonth: "October",
    },
    hero: [{ artwork: artwork(), artist: null }],
    topArtist: artist(),
    newArtists: [artist({ slug: "diambe", name: "Diambe" })],
    wall: {
      firstDiscovery: artwork(),
      newestAddition: null,
      centerpiece: null,
      commonThread: null,
    },
    recommendations: [artwork({ slug: "rec", title: "Infinity Net" })],
    ...overrides,
  }
}

// The intro is also rendered off screen for “Share your year”; skip that copy
const VISIBLE = { ignore: '[aria-hidden="true"] *, script, style' }

describe("FramedApp", () => {
  const goForward = (times: number) => {
    Array.from({ length: times }).forEach(() => {
      fireEvent.keyDown(window, { key: "ArrowRight" })
    })
  }

  it("opens the stories on the user’s greeting", () => {
    renderWithRelay({ Framed: () => framed() })

    expect(
      screen.getByText("Hi Maya, here’s your year in art.", VISIBLE)
    ).toBeInTheDocument()
    expect(
      screen.getByRole("button", { name: "Next slide" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("heading", { name: "Your 2026 Gallery Wall" })
    ).not.toBeInTheDocument()
  })

  it("shows the top artist from Metaphysics on the third slide", () => {
    renderWithRelay({ Framed: () => framed() })

    goForward(2)

    expect(screen.getByText("Yayoi Kusama", VISIBLE)).toBeInTheDocument()
    expect(screen.getByText("Japanese", VISIBLE)).toBeInTheDocument()
  })

  it("skips the top artist slide when there is none", () => {
    renderWithRelay({ Framed: () => framed({ topArtist: null }) })

    expect(screen.getAllByTestId("framed-stories-progress-bar")).toHaveLength(5)
  })
})
