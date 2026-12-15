import { screen, within } from "@testing-library/react"
import { FramedApp } from "Apps/Framed/FramedApp"
import { setupTestWrapperTL } from "DevTools/setupTestWrapperTL"
import type { FramedAppTestQuery } from "__generated__/FramedAppTestQuery.graphql"
import { HeadProvider } from "react-head"
import { graphql } from "react-relay"

jest.unmock("react-relay")

let isStoriesView = false

const { renderWithRelay } = setupTestWrapperTL<FramedAppTestQuery>({
  Component: ({ me }) => {
    return (
      <HeadProvider>
        <FramedApp framed={me!.framed!} isStoriesView={isStoriesView} />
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
    date: "1994",
    artistNames: "Yayoi Kusama",
    partner: { name: "Example Gallery" },
    saleMessage: "US$12,000",
    isSold: false,
    isForSale: true,
    isAcquireable: true,
    isOfferable: false,
    isInquireable: false,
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

describe("FramedApp", () => {
  beforeEach(() => {
    isStoriesView = false
  })

  it("shows the stories when isStoriesView is true", () => {
    isStoriesView = true
    renderWithRelay({ Framed: () => framed() })

    expect(
      screen.getByRole("button", { name: "Next slide" })
    ).toBeInTheDocument()
  })

  it("shows the scrolling page when isStoriesView is false", () => {
    renderWithRelay({ Framed: () => framed() })

    expect(
      screen.getByRole("heading", { name: "Your 2026 Gallery Wall" })
    ).toBeInTheDocument()
    expect(
      screen.queryByRole("button", { name: "Next slide" })
    ).not.toBeInTheDocument()
  })

  it("renders the user’s year from Metaphysics", () => {
    renderWithRelay({ Framed: () => framed() })

    expect(
      screen.getByText("Hi Maya, here’s your year in art.")
    ).toBeInTheDocument()
    expect(screen.getAllByText("October").length).toBeGreaterThan(0)
    expect(
      screen.getByRole("link", { name: "See Kusama’s Work" })
    ).toHaveAttribute("href", "/artist/yayoi-kusama")
    expect(screen.getByText("Diambe")).toBeInTheDocument()
    expect(screen.getByText("Purchase")).toBeInTheDocument()
  })

  it("skips empty wall slots", () => {
    renderWithRelay({ Framed: () => framed() })

    expect(screen.getAllByTestId("framed-gallery-wall-entry")).toHaveLength(1)
  })

  it("shows “See It Again” and no price for a sold work", () => {
    renderWithRelay({
      Framed: () => {
        return framed({
          wall: {
            firstDiscovery: artwork({ isSold: true, isForSale: false }),
            newestAddition: null,
            centerpiece: null,
            commonThread: null,
          },
        })
      },
    })

    const [entry] = screen.getAllByTestId("framed-gallery-wall-entry")

    expect(within(entry).getByText("See It Again")).toBeInTheDocument()
    expect(within(entry).queryByText("US$12,000")).not.toBeInTheDocument()
  })

  it("hides the top-artist panel when there is none", () => {
    renderWithRelay({ Framed: () => framed({ topArtist: null }) })

    expect(
      screen.queryByText("Your Top Artist of 2026")
    ).not.toBeInTheDocument()
  })
})
