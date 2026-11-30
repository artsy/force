export interface ArtistAboutCounts {
  insights: number
  soloShows: number
  fairBooths: number
  artistSeries: number
  currentShows: number
}

export interface ArtistAboutContent {
  hasAchievements: boolean
  hasArtistSeries: boolean
  hasCurrentShows: boolean
  hasAbout: boolean
}

export const getArtistAboutContent = (
  counts: ArtistAboutCounts,
): ArtistAboutContent => {
  const hasAchievements =
    counts.insights > 0 || counts.soloShows > 0 || counts.fairBooths > 0
  const hasArtistSeries = counts.artistSeries > 0
  const hasCurrentShows = counts.currentShows > 0

  return {
    hasAchievements,
    hasArtistSeries,
    hasCurrentShows,
    hasAbout: hasAchievements || hasArtistSeries || hasCurrentShows,
  }
}
