import type { ArtistCombinedRoute_artist$data } from "__generated__/ArtistCombinedRoute_artist.graphql"

export interface ArtistAboutContent {
  hasAchievements: boolean
  hasArtistSeries: boolean
  hasCurrentShows: boolean
  hasAbout: boolean
}

export const getArtistAboutContent = (
  artist: Pick<
    ArtistCombinedRoute_artist$data,
    "insights" | "soloShows" | "fairBooths" | "artistSeries" | "currentShows"
  >,
): ArtistAboutContent => {
  const hasAchievements =
    (artist.insights?.length ?? 0) > 0 ||
    (artist.soloShows?.totalCount ?? 0) > 0 ||
    (artist.fairBooths?.totalCount ?? 0) > 0
  const hasArtistSeries = (artist.artistSeries?.totalCount ?? 0) > 0
  const hasCurrentShows = (artist.currentShows?.totalCount ?? 0) > 0

  return {
    hasAchievements,
    hasArtistSeries,
    hasCurrentShows,
    hasAbout: hasAchievements || hasArtistSeries || hasCurrentShows,
  }
}
