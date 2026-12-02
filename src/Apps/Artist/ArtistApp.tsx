import { Spacer } from "@artsy/palette"
import { useFlag } from "@unleash/proxy-client-react"
import { ArtistHeaderFragmentContainer } from "Apps/Artist/Components/ArtistHeader/ArtistHeader"
import { ArtistStoryHeader } from "Apps/Artist/Components/ArtistStoryHeader/ArtistStoryHeader"
import { useHasArtistStoryBiography } from "Apps/Artist/Components/ArtistStoryHeader/ArtistStoryBiography"
import { useHasArtistStoryHeaderImage } from "Apps/Artist/Components/ArtistStoryHeader/ArtistStoryHeaderImage"
import { Analytics } from "System/Contexts/AnalyticsContext"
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
  const isArtistStoryEnabled = useFlag("fireworksq4_artist-story")
  const hasStoryHeaderImage = useHasArtistStoryHeaderImage(artist)
  const hasStoryBiography = useHasArtistStoryBiography(artist)
  const shouldShowStoryHeader =
    isArtistStoryEnabled && hasStoryHeaderImage && hasStoryBiography

  useScrollToOpenArtistAuthModal({ name: artist.name })

  return (
    <>
      <ArtistMetaFragmentContainer artist={artist} />

      <Analytics contextPageOwnerId={artist.internalID}>
        {shouldShowStoryHeader ? (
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
      </Analytics>
    </>
  )
}

const artistAppLayoutFragment = graphql`
  fragment ArtistApp_artist on Artist {
    ...ArtistMeta_artist
    ...ArtistHeader_artist
    ...ArtistStoryHeader_artist
    ...ArtistStoryHeaderImage_artist
    ...ArtistStoryBiography_artist
    internalID
    name
  }
`
