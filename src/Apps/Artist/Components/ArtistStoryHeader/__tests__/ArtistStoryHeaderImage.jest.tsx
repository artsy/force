import { act, screen } from "@testing-library/react"
import { ArtistStoryHeaderImage } from "Apps/Artist/Components/ArtistStoryHeader/ArtistStoryHeaderImage"
import { setupTestWrapperTL } from "DevTools/setupTestWrapperTL"
import ArtistStoryHeaderImage_Test_Query, {
  type ArtistStoryHeaderImage_Test_Query as TestQuery,
} from "__generated__/ArtistStoryHeaderImage_Test_Query.graphql"
import { graphql } from "react-relay"
import { createOperationDescriptor } from "relay-runtime"
import { MockPayloadGenerator } from "relay-test-utils"

jest.unmock("react-relay")
jest.mock("react-tracking")
jest.mock("System/Hooks/useAnalyticsContext", () => ({
  useAnalyticsContext: jest.fn(() => ({})),
}))

const { renderWithRelay } = setupTestWrapperTL<TestQuery>({
  Component: ArtistStoryHeaderImage,
  query: graphql`
    query ArtistStoryHeaderImage_Test_Query @relay_test_operation {
      artist(id: "jane-example") {
        ...ArtistStoryHeaderImage_artist
      }
    }
  `,
})

const artistResolvers = ({ src, alt }: { src: string; alt: string }) => ({
  Artist: () => ({
    id: "artist-relay-id",
    name: "Jane Example",
    featuredStory: {
      headerImage: {
        altText: alt,
        credit: null,
        image: { resized: { src, srcSet: "" } },
      },
    },
    coverArtwork: null,
  }),
})

describe("ArtistStoryHeaderImage", () => {
  it("replaces the image element when the image source changes", () => {
    const { env } = renderWithRelay(
      artistResolvers({ src: "https://example.com/first.jpg", alt: "First" }),
    )

    const firstImage = screen.getByAltText("First")

    const operation = createOperationDescriptor(
      ArtistStoryHeaderImage_Test_Query,
      {},
    )
    act(() => {
      env.commitPayload(
        operation,
        MockPayloadGenerator.generate(
          operation,
          artistResolvers({
            src: "https://example.com/second.jpg",
            alt: "Second",
          }),
        ).data ?? {},
      )
    })

    expect(firstImage).not.toBeInTheDocument()
    expect(screen.getByAltText("Second")).toHaveAttribute(
      "src",
      "https://example.com/second.jpg",
    )
  })
})
