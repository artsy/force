import { Spacer } from "@artsy/palette"
import { ArtistHeaderFragmentContainer } from "Apps/Artist/Components/ArtistHeader/ArtistHeader"
import { useHasArtistStoryBiography } from "Apps/Artist/Components/ArtistStoryHeader/ArtistStoryBiography"
import { ArtistStoryHeader } from "Apps/Artist/Components/ArtistStoryHeader/ArtistStoryHeader"
import { useHasArtistStoryHeaderImage } from "Apps/Artist/Components/ArtistStoryHeader/ArtistStoryHeaderImage"
import {
  ARTIST_STORY_EXPERIMENT,
  ArtistStoryEligibilityProvider,
  useArtistStoryVariant,
} from "Apps/Artist/Utils/useArtistStoryVariant"
import { Analytics } from "System/Contexts/AnalyticsContext"
import { useRouter } from "System/Hooks/useRouter"
import { useTrackFeatureVariantOnMount } from "System/Hooks/useTrackFeatureVariant"
import { Jump } from "Utils/Hooks/useJump"
import { useScrollToOpenArtistAuthModal } from "Utils/Hooks/useScrollToOpenArtistAuthModal"
import type { ArtistApp_artist$key } from "__generated__/ArtistApp_artist.graphql"
import { graphql, useFragment } from "react-relay"
import { ArtistMetaFragmentContainer } from "./Components/ArtistMeta/ArtistMeta"

interface ArtistAppProps {
  artist: ArtistApp_artist$key
}

export const ArtistApp: React.FC<React.PropsWithChildren<ArtistAppProps>> = ({
  artist: artistRef,
  children,
}) => {
  const artist = useFragment(artistAppLayoutFragment, artistRef)
  const { variantName, hasStory } = useArtistStoryVariant()
  const hasStoryHeaderImage = useHasArtistStoryHeaderImage(artist)
  const hasStoryBiography = useHasArtistStoryBiography(artist)
  const isStoryHeaderEligible = hasStoryHeaderImage && hasStoryBiography
  const { match } = useRouter()
  // On a client-side navigation the route changes before the new artist's data arrives
  const isArtistLoaded = artist.slug === match?.params?.artistID

  useTrackFeatureVariantOnMount({
    experimentName: ARTIST_STORY_EXPERIMENT,
    // The hook skips "disabled". Without a header image and a bio every variant shows the old page.
    variantName:
      isStoryHeaderEligible && isArtistLoaded ? variantName : "disabled",
  })

  useScrollToOpenArtistAuthModal({ name: artist.name })

  return (
    <>
      <ArtistMetaFragmentContainer artist={artist} />

      <Analytics contextPageOwnerId={artist.internalID}>
        <ArtistStoryEligibilityProvider value={isStoryHeaderEligible}>
          {hasStory && isStoryHeaderEligible ? (
            <ArtistStoryHeader artist={artist} />
          ) : (
            <>
              <Spacer y={[0, 4]} />
              <ArtistHeaderFragmentContainer artist={artist} />

              <Spacer y={4} />
            </>
          )}

          <Jump id="artistContentArea" />

          {children}
        </ArtistStoryEligibilityProvider>
      </Analytics>
    </>
  )
}

const artistAppLayoutFragment = graphql`
  fragment ArtistApp_artist on Artist
  @argumentDefinitions(articlesFirst: { type: "Int", defaultValue: 3 }) {
    ...ArtistMeta_artist
    ...ArtistHeader_artist @arguments(articlesFirst: $articlesFirst)
    ...ArtistStoryHeader_artist @arguments(articlesFirst: $articlesFirst)
    ...ArtistStoryHeaderImage_artist
    ...ArtistStoryBiography_artist
    internalID
    slug
    name
  }
`
