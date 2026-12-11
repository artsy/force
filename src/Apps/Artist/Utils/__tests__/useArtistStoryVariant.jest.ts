import { renderHook } from "@testing-library/react"
import { useVariant } from "@unleash/proxy-client-react"
import {
  ArtistStoryEligibilityProvider,
  useArtistStoryVariant,
} from "Apps/Artist/Utils/useArtistStoryVariant"
import { createElement } from "react"

describe("useArtistStoryVariant", () => {
  it.each([
    ["video-experiment", true],
    ["image-experiment", true],
    ["control", false],
    ["disabled", false],
    ["unknown-variant", false],
  ])("for the %s variant has a story: %s", (name, hasStory) => {
    ;(useVariant as jest.Mock).mockReturnValue({ name })

    const { result } = renderHook(() => useArtistStoryVariant())

    expect(result.current).toEqual({ variantName: name, hasStory })
  })

  it.each(["video-experiment", "image-experiment"])(
    "has no story in %s when the artist is not eligible",
    name => {
      ;(useVariant as jest.Mock).mockReturnValue({ name })

      const { result } = renderHook(() => useArtistStoryVariant(), {
        wrapper: ({ children }) => {
          return createElement(
            ArtistStoryEligibilityProvider,
            { value: false },
            children,
          )
        },
      })

      expect(result.current).toEqual({ variantName: name, hasStory: false })
    },
  )
})
