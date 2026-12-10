/**
 * One-off: build the "Your 2026, Framed" fixture from one row of the Braze
 * export (the BRAZE tab of the Framed data sheet, saved as CSV).
 *
 * The row holds a user's stats plus the Gravity IDs picked for them. This
 * script hydrates those IDs from Metaphysics (production, public fields, no
 * auth) and writes `fixtures/framed2026.json`.
 *
 * Force is public: only ever commit the fixture built from the sample row
 * (`fixtures/framed2026.sample.csv`), never one from a real user's row.
 *
 * The export has no columns for the header works, the top artist's feature
 * work or the “On to 2027” rail, so this script derives them:
 * - header: earliest save, most viewed, most recent save, then top medium,
 *   back-filled with the top artist, then new artists, when short
 * - feature work: the top artist's cover artwork
 * - rail: `recommended_artwork_ids` when the CSV has it (the sample does),
 *   back-filled to three from the Most Loved collection
 *
 * Usage:
 *   node -r @swc-node/register src/Apps/Framed/scripts/fetchFixture.ts \
 *     [path/to/export.csv] [external_id]
 *
 * Defaults to `fixtures/framed2026.sample.csv` and its first row.
 */

import { readFileSync, writeFileSync } from "fs"
import { join } from "path"
import type {
  FramedArtist,
  FramedArtwork,
  FramedFixture,
  FramedImage,
} from "../framedTypes"

const METAPHYSICS_URL = "https://metaphysics-production.artsy.net/v2"
const FIXTURES_DIR = join(__dirname, "..", "fixtures")
const SAMPLE_CSV_PATH = join(FIXTURES_DIR, "framed2026.sample.csv")
/** Committed: only ever built from the sample row */
const SAMPLE_OUTPUT_PATH = join(FIXTURES_DIR, "framed2026.json")
/** Git-ignored: any other row, so a real user's data can't be committed */
const LOCAL_OUTPUT_PATH = join(FIXTURES_DIR, "framed2026.local.json")

/** Columns of the Braze export. Blank means “no pick” for that slot. */
interface FramedCsvRow {
  external_id: string
  fr26_first_name: string
  /** A number, or “Under 10” */
  fr26_artworks_viewed: string
  /** A number, or “Under 10” */
  fr26_artists_viewed: string
  /** A number, or “Less than 30” */
  fr26_days_active: string
  fr26_busiest_month: string
  fr26_top_artist_id: string
  fr26_top_artist_nationality: string
  fr26_new_artist_1_id: string
  fr26_new_artist_1_nationality: string
  fr26_new_artist_2_id: string
  fr26_new_artist_2_nationality: string
  fr26_new_artist_3_id: string
  fr26_new_artist_3_nationality: string
  fr26_early_artwork_id: string
  fr26_latest_artwork_id: string
  fr26_centerpiece_artwork_id: string
  fr26_top_medium: string
  fr26_medium_artwork_id: string
  /** Not in the Braze export; `|`-separated, sample only */
  recommended_artwork_ids?: string
}

const IMAGE_FIELDS = `
  url(version: ["larger", "large"])
  aspectRatio
  width
  height
`

const ARTWORK_FIELDS = `
  slug
  title
  date
  artistNames
  partner { name }
  saleMessage
  isSold
  isForSale
  isAcquireable
  isOfferable
  isInquireable
  href
  image { ${IMAGE_FIELDS} }
`

const ARTIST_FIELDS = `
  slug
  name
  nationality
  href
  coverArtwork { ${ARTWORK_FIELDS} }
`

/** Minimal CSV parser: handles quoted fields, escaped quotes and CRLF. */
const parseCsv = (text: string): Record<string, string>[] => {
  const rows: string[][] = []
  let row: string[] = []
  let field = ""
  let isInQuotes = false
  // A quote inside a quoted field either closes it or, if doubled, escapes
  let isQuotePending = false

  const consumeUnquoted = (char: string) => {
    if (char === '"') {
      isInQuotes = true
      return
    }
    if (char === ",") {
      row.push(field)
      field = ""
      return
    }
    if (char === "\n") {
      row.push(field)
      rows.push(row)
      row = []
      field = ""
      return
    }
    field += char
  }

  Array.from(text.replace(/\r\n?/g, "\n")).forEach(char => {
    if (isQuotePending) {
      isQuotePending = false
      if (char === '"') {
        field += '"'
        return
      }
      isInQuotes = false
      consumeUnquoted(char)
      return
    }

    if (isInQuotes) {
      if (char === '"') {
        isQuotePending = true
        return
      }
      field += char
      return
    }

    consumeUnquoted(char)
  })

  if (field !== "" || row.length > 0) {
    row.push(field)
    rows.push(row)
  }

  const [header, ...body] = rows.filter(r => {
    return r.some(cell => cell.trim() !== "")
  })

  return body.map(cells => {
    return Object.fromEntries(
      header.map((key, index) => {
        return [key.trim(), (cells[index] ?? "").trim()]
      })
    )
  })
}

const splitIds = (value = ""): string[] => {
  return value
    .split("|")
    .map(id => id.trim())
    .filter(Boolean)
}

class NotFoundError extends Error {}

const query = async <T>(graphql: string): Promise<T> => {
  const response = await fetch(METAPHYSICS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: graphql }),
  })

  if (!response.ok) {
    throw new Error(`Metaphysics responded ${response.status}`)
  }

  const json = await response.json()

  if (json.errors?.length) {
    const isNotFound = json.errors.every((error: any) => {
      return error.extensions?.httpStatusCodes?.includes(404)
    })
    const message = JSON.stringify(json.errors, null, 2)

    throw isNotFound ? new NotFoundError(message) : new Error(message)
  }

  return json.data
}

/** Only “not found” (unpublished, deleted) empties a slot; anything else fails the run */
const nullIfNotFound = (error: unknown) => {
  if (error instanceof NotFoundError) return null
  throw error
}

const toImage = (image: any): FramedImage | null => {
  if (!image?.url) return null

  const { url, aspectRatio, width, height } = image

  return { url, aspectRatio, width: width ?? null, height: height ?? null }
}

const toArtwork = (artwork: any): FramedArtwork => {
  return {
    slug: artwork.slug,
    title: artwork.title,
    date: artwork.date ?? null,
    artistNames: artwork.artistNames,
    partner: artwork.partner ? { name: artwork.partner.name } : null,
    saleMessage: artwork.saleMessage ?? null,
    isSold: Boolean(artwork.isSold),
    isForSale: Boolean(artwork.isForSale),
    isAcquireable: Boolean(artwork.isAcquireable),
    isOfferable: Boolean(artwork.isOfferable),
    isInquireable: Boolean(artwork.isInquireable),
    image: toImage(artwork.image),
    href: artwork.href,
  }
}

/** A blank ID, or one Metaphysics can't find, is a skipped slot */
const fetchArtwork = async (id: string): Promise<FramedArtwork | null> => {
  if (!id) return null

  const data = await query<{ artwork: any }>(
    `{ artwork(id: ${JSON.stringify(id)}) { ${ARTWORK_FIELDS} } }`
  ).catch(nullIfNotFound)

  return data?.artwork ? toArtwork(data.artwork) : null
}

/** The same for everyone: back-fills the “On to 2027” rail */
const fetchMostLoved = async (count: number): Promise<FramedArtwork[]> => {
  if (count <= 0) return []

  const { marketingCollection } = await query<{ marketingCollection: any }>(
    `{ marketingCollection(slug: "most-loved") {
      artworksConnection(first: ${count}) { edges { node { ${ARTWORK_FIELDS} } } }
    } }`
  )

  return (marketingCollection?.artworksConnection?.edges ?? []).map(
    (edge: any) => {
      return toArtwork(edge.node)
    }
  )
}

interface FetchedArtist {
  artist: FramedArtist
  coverArtwork: FramedArtwork | null
}

const fetchArtist = async ({
  id,
  nationality,
}: {
  id: string
  nationality: string
}): Promise<FetchedArtist | null> => {
  if (!id) return null

  const data = await query<{ artist: any }>(
    `{ artist(id: ${JSON.stringify(id)}) { ${ARTIST_FIELDS} } }`
  ).catch(nullIfNotFound)

  const artist = data?.artist
  if (!artist) return null

  const coverArtwork = artist.coverArtwork
    ? toArtwork(artist.coverArtwork)
    : null

  return {
    artist: {
      slug: artist.slug,
      name: artist.name,
      // The export's nationality is what the email shows
      nationality: nationality || artist.nationality || null,
      href: artist.href,
      image: coverArtwork?.image ?? null,
    },
    coverArtwork,
  }
}

const isPresent = <T>(value: T | null): value is T => value !== null

const buildFixture = async (row: FramedCsvRow): Promise<FramedFixture> => {
  const [
    topArtist,
    newArtists,
    firstDiscovery,
    newestAddition,
    centerpiece,
    commonThread,
    recommendations,
  ] = await Promise.all([
    fetchArtist({
      id: row.fr26_top_artist_id,
      nationality: row.fr26_top_artist_nationality,
    }),
    Promise.all(
      ([1, 2, 3] as const).map(index => {
        return fetchArtist({
          id: row[`fr26_new_artist_${index}_id`],
          nationality: row[`fr26_new_artist_${index}_nationality`],
        })
      })
    ),
    fetchArtwork(row.fr26_early_artwork_id),
    fetchArtwork(row.fr26_latest_artwork_id),
    fetchArtwork(row.fr26_centerpiece_artwork_id),
    fetchArtwork(row.fr26_medium_artwork_id),
    Promise.all(splitIds(row.recommended_artwork_ids).map(fetchArtwork)),
  ])

  if (!topArtist?.coverArtwork) {
    throw new Error(`No top artist or cover artwork for ${row.external_id}`)
  }

  const freshDiscoveries = newArtists.filter(isPresent).map(({ artist }) => {
    return artist
  })

  // Earliest save, most viewed, most recent save, then top medium; artists
  // fill any gap
  const hero = [
    ...[firstDiscovery, centerpiece, newestAddition, commonThread]
      .filter(isPresent)
      .map(artwork => {
        return { artwork }
      }),
    ...[topArtist.artist, ...freshDiscoveries].map(artist => {
      return { artist }
    }),
  ].slice(0, 3)

  // Up to three “We Think You'll Love” works, back-filled from Most Loved
  const personalRecommendations = recommendations.filter(isPresent).slice(0, 3)
  const mostLoved = await fetchMostLoved(3 - personalRecommendations.length)

  return {
    user: {
      firstName: row.fr26_first_name,
      artworksViewed: row.fr26_artworks_viewed,
      artistsCaught: row.fr26_artists_viewed,
      daysWithArt: row.fr26_days_active,
      busiestMonth: row.fr26_busiest_month,
      topMedium: row.fr26_top_medium,
    },
    hero,
    topArtist: {
      artist: topArtist.artist,
      featureArtwork: topArtist.coverArtwork,
    },
    freshDiscoveries,
    galleryWall: { firstDiscovery, newestAddition, centerpiece, commonThread },
    recommendations: [...personalRecommendations, ...mostLoved],
    hasPersonalRecommendations: personalRecommendations.length > 0,
  }
}

const main = async () => {
  const [csvPath = SAMPLE_CSV_PATH, userId] = process.argv.slice(2)

  const rows = parseCsv(
    readFileSync(csvPath, "utf8")
  ) as unknown as FramedCsvRow[]

  const row = userId
    ? rows.find(candidate => {
        return candidate.external_id === userId
      })
    : rows[0]

  if (!row) throw new Error(`No CSV row found${userId ? ` for ${userId}` : ""}`)

  const fixture = await buildFixture(row)

  const isSample =
    csvPath === SAMPLE_CSV_PATH && row.external_id === "sample-maya"
  const outputPath = isSample ? SAMPLE_OUTPUT_PATH : LOCAL_OUTPUT_PATH

  writeFileSync(outputPath, `${JSON.stringify(fixture, null, 2)}\n`)
  process.stdout.write(`Wrote ${outputPath}\n`)
}

main().catch(error => {
  process.stderr.write(`${error.stack ?? error}\n`)
  process.exit(1)
})
