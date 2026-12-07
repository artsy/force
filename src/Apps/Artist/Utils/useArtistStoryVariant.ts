import { useVariant } from "@unleash/proxy-client-react"
import { createContext, useContext } from "react"

export const ARTIST_STORY_EXPERIMENT = "fireworksq4_artist-story"
export const ARTIST_STORY_VIDEO_VARIANT = "video-experiment"
export const ARTIST_STORY_IMAGE_VARIANT = "image-experiment"

export const isArtistStoryVariant = (name?: string) => {
  return (
    name === ARTIST_STORY_VIDEO_VARIANT || name === ARTIST_STORY_IMAGE_VARIANT
  )
}

// ArtistApp sets this to false for an artist that cannot show the new header
const ArtistStoryEligibilityContext = createContext(true)

export const ArtistStoryEligibilityProvider =
  ArtistStoryEligibilityContext.Provider

export const useArtistStoryVariant = () => {
  useVariant(ARTIST_STORY_EXPERIMENT)
  const name = "video-experiment"
  const isEligible = useContext(ArtistStoryEligibilityContext)

  return {
    variantName: name,
    hasStory: isArtistStoryVariant(name) && isEligible,
  }
}
