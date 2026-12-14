import type {
  FramedArtist,
  FramedArtwork,
  FramedHeroItem,
  FramedImage,
  FramedPageData,
} from "Apps/Framed/framedTypes"
import type { FramedApp_framed$data } from "__generated__/FramedApp_framed.graphql"
import type { framedPageData_artist$key } from "__generated__/framedPageData_artist.graphql"
import type { framedPageData_artwork$key } from "__generated__/framedPageData_artwork.graphql"
import { graphql, readInlineData } from "react-relay"

/**
 * Turns `me.framed` into the plain shape the section components take, so
 * they keep working (and testing) without Relay.
 */
export const toFramedPageData = (
  framed: FramedApp_framed$data
): FramedPageData => {
  const {
    firstName,
    topMedium,
    stats,
    hero,
    topArtist,
    newArtists,
    wall,
    recommendations,
    hasPersonalRecommendations,
  } = framed

  const featured = topArtist
    ? {
        artist: toFramedArtist(topArtist),
        featureArtwork: readCoverArtwork(topArtist),
      }
    : null

  return {
    user: {
      firstName: firstName ?? null,
      artworksViewed: stats.artworksViewed,
      artistsCaught: stats.artistsEngaged,
      daysWithArt: stats.activeDays,
      busiestMonth: stats.busiestMonth ?? null,
      topMedium: topMedium ?? null,
    },
    hero: hero.flatMap(toFramedHeroItem),
    topArtist: featured,
    freshDiscoveries: newArtists.map(toFramedArtist),
    galleryWall: {
      firstDiscovery: toFramedArtworkOrNull(wall.firstDiscovery),
      newestAddition: toFramedArtworkOrNull(wall.newestAddition),
      centerpiece: toFramedArtworkOrNull(wall.centerpiece),
      commonThread: toFramedArtworkOrNull(wall.commonThread),
    },
    recommendations: recommendations.map(toFramedArtwork),
    hasPersonalRecommendations,
  }
}

const toFramedHeroItem = (
  item: FramedApp_framed$data["hero"][number]
): FramedHeroItem[] => {
  if (item.artwork) return [{ artwork: toFramedArtwork(item.artwork) }]
  if (item.artist) return [{ artist: toFramedArtist(item.artist) }]
  return []
}

const toFramedArtwork = (key: framedPageData_artwork$key): FramedArtwork => {
  const artwork = readInlineData(ARTWORK_FRAGMENT, key)
  const { partner } = artwork

  return {
    slug: artwork.slug,
    title: artwork.title ?? "",
    date: artwork.date ?? null,
    artistNames: artwork.artistNames ?? "",
    partner: partner?.name ? { name: partner.name } : null,
    saleMessage: artwork.saleMessage ?? null,
    isSold: Boolean(artwork.isSold),
    isForSale: Boolean(artwork.isForSale),
    isAcquireable: Boolean(artwork.isAcquireable),
    isOfferable: Boolean(artwork.isOfferable),
    isInquireable: Boolean(artwork.isInquireable),
    image: toFramedImage(artwork.image),
    href: artwork.href ?? `/artwork/${artwork.slug}`,
  }
}

const toFramedArtworkOrNull = (
  key: framedPageData_artwork$key | null | undefined
): FramedArtwork | null => {
  return key ? toFramedArtwork(key) : null
}

const toFramedArtist = (key: framedPageData_artist$key): FramedArtist => {
  const artist = readInlineData(ARTIST_FRAGMENT, key)

  return {
    slug: artist.slug,
    name: artist.name ?? "",
    nationality: artist.nationality || null,
    href: artist.href ?? `/artist/${artist.slug}`,
    image: toFramedArtworkOrNull(artist.coverArtwork)?.image ?? null,
  }
}

const readCoverArtwork = (
  key: framedPageData_artist$key
): FramedArtwork | null => {
  const { coverArtwork } = readInlineData(ARTIST_FRAGMENT, key)
  return toFramedArtworkOrNull(coverArtwork)
}

type ImageData = {
  readonly url: string | null | undefined
  readonly aspectRatio: number
  readonly width: number | null | undefined
  readonly height: number | null | undefined
}

const toFramedImage = (
  image: ImageData | null | undefined
): FramedImage | null => {
  if (!image?.url) return null

  const { url, aspectRatio, width, height } = image

  return { url, aspectRatio, width: width ?? null, height: height ?? null }
}

const ARTWORK_FRAGMENT = graphql`
  fragment framedPageData_artwork on Artwork @inline {
    slug
    title
    date
    artistNames
    partner {
      name
    }
    saleMessage
    isSold
    isForSale
    isAcquireable
    isOfferable
    isInquireable
    href
    image {
      url(version: ["main", "normalized", "larger", "large"])
      aspectRatio
      width
      height
    }
  }
`

const ARTIST_FRAGMENT = graphql`
  fragment framedPageData_artist on Artist @inline {
    slug
    name
    nationality
    href
    coverArtwork {
      ...framedPageData_artwork
    }
  }
`
