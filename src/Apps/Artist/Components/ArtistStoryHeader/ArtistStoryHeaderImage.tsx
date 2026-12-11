import {
  ActionType,
  type ClickedArtistArtworkImage,
  ContextModule,
  OwnerType,
} from "@artsy/cohesion"
import { Box, Image, THEME, Text } from "@artsy/palette"
import { isValidImage } from "Apps/Artist/Components/ArtistHeader/ArtistHeaderImage"
import { BlurredImagePlaceholder } from "Components/BlurredImagePlaceholder"
import { RouterLink } from "System/Components/RouterLink"
import { useAnalyticsContext } from "System/Hooks/useAnalyticsContext"
import type {
  ArtistStoryHeaderImage_artist$data,
  ArtistStoryHeaderImage_artist$key,
} from "__generated__/ArtistStoryHeaderImage_artist.graphql"
import { graphql, useFragment } from "react-relay"
import { useTracking } from "react-tracking"

interface ArtistStoryHeaderImageProps {
  artist: ArtistStoryHeaderImage_artist$key
}

export const useHasArtistStoryHeaderImage = (
  artistRef: ArtistStoryHeaderImage_artist$key,
) => {
  const artist = useFragment(FRAGMENT, artistRef)

  return !!getHeaderImageSource(artist)
}

/** Fills its positioned parent. */
export const ArtistStoryHeaderImage: React.FC<ArtistStoryHeaderImageProps> = ({
  artist: artistRef,
}) => {
  const artist = useFragment(FRAGMENT, artistRef)
  const source = getHeaderImageSource(artist)
  const { trackEvent } = useTracking()
  const { contextPageOwnerType, contextPageOwnerId, contextPageOwnerSlug } =
    useAnalyticsContext()

  if (!source) {
    return null
  }

  const handleClick = () => {
    if (!contextPageOwnerId || !contextPageOwnerSlug || !source.artwork) {
      return
    }

    const payload: ClickedArtistArtworkImage = {
      action: ActionType.clickedArtistArtworkImage,
      context_module: ContextModule.artistHeader,
      context_page_owner_type: contextPageOwnerType,
      context_page_owner_id: contextPageOwnerId,
      context_page_owner_slug: contextPageOwnerSlug,
      destination_page_owner_type: OwnerType.artwork,
      destination_page_owner_id: source.artwork.internalID,
      destination_page_owner_slug: source.artwork.slug,
    }
    trackEvent(payload)
  }

  const image = (
    <Image
      key={source.src}
      src={source.src}
      srcSet={source.srcSet}
      alt={source.alt}
      width="100%"
      height="100%"
      fetchPriority="high"
      style={{ objectFit: "cover" }}
    />
  )

  return (
    <>
      <BlurredImagePlaceholder src={source.src} lazyLoad={false} />

      <Box position="absolute" top={0} left={0} width="100%" height="100%">
        {source.artwork?.href ? (
          <RouterLink
            to={source.artwork.href}
            display="block"
            width="100%"
            height="100%"
            onClick={handleClick}
          >
            {image}
          </RouterLink>
        ) : (
          image
        )}
      </Box>

      {source.credit && (
        <Box position="absolute" top={0} left={0} p={2}>
          <Text
            variant="xs"
            color="mono15"
            style={{ textShadow: THEME.effects.textShadow }}
          >
            {source.credit}
          </Text>
        </Box>
      )}
    </>
  )
}

const getHeaderImageSource = (artist: ArtistStoryHeaderImage_artist$data) => {
  const headerImage = artist.featuredStory?.headerImage
  const resized = headerImage?.image?.resized

  if (headerImage && resized) {
    return {
      src: resized.src,
      srcSet: resized.srcSet,
      alt: headerImage.altText,
      credit: headerImage.credit,
      artwork: null,
    }
  }

  const { coverArtwork } = artist

  if (coverArtwork && isValidImage(coverArtwork.image)) {
    return {
      src: coverArtwork.image.src,
      alt: coverArtwork.imageTitle || `Artwork by ${artist.name}`,
      artwork: coverArtwork,
    }
  }

  return null
}

const FRAGMENT = graphql`
  fragment ArtistStoryHeaderImage_artist on Artist {
    name
    featuredStory {
      headerImage {
        altText
        credit
        image {
          resized(
            width: 1600
            version: ["main", "normalized", "larger", "large"]
          ) {
            src
            srcSet
          }
        }
      }
    }
    coverArtwork {
      internalID
      slug
      href
      imageTitle
      image {
        src: url(version: ["larger", "larger"])
        width
        height
      }
    }
  }
`
