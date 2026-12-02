import type { ArtistCareerHighlights_artist$data } from "__generated__/ArtistCareerHighlights_artist.graphql"

export type HighlightRow =
  | {
      kind: "insight"
      insight: ArtistCareerHighlights_artist$data["insights"][number]
    }
  | {
      kind: "soloShows"
      shows: NonNullable<ArtistCareerHighlights_artist$data["soloShows"]>
    }
  | {
      kind: "fairBooths"
      shows: NonNullable<ArtistCareerHighlights_artist$data["fairBooths"]>
    }

export const getInsightRows = (
  insights: ArtistCareerHighlights_artist$data["insights"],
): HighlightRow[] => {
  return insights.map(insight => {
    return { kind: "insight", insight }
  })
}

export const getShowRows = (
  artist: Pick<ArtistCareerHighlights_artist$data, "soloShows" | "fairBooths">,
): HighlightRow[] => {
  const { soloShows, fairBooths } = artist
  const rows: HighlightRow[] = []

  if (soloShows && (soloShows.totalCount ?? 0) > 0) {
    rows.push({ kind: "soloShows", shows: soloShows })
  }

  if (fairBooths && (fairBooths.totalCount ?? 0) > 0) {
    rows.push({ kind: "fairBooths", shows: fairBooths })
  }

  return rows
}
