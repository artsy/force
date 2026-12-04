/**
 * One-off: build the "Your 2026, Framed" fixture from a CSV row.
 *
 * The CSV (exported from Redshift) holds a user's personal stats plus the
 * artist and artwork slugs picked for them. This script hydrates those slugs
 * from Metaphysics (production, public fields, no auth) and writes
 * `fixtures/framed2026.json`.
 *
 * Usage:
 *   node -r @swc-node/register src/Apps/Framed/scripts/fetchFixture.ts \
 *     [path/to/export.csv] [user_id]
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
const OUTPUT_PATH = join(FIXTURES_DIR, "framed2026.json")

/** Columns expected in the CSV. Multi-value columns are `|`-separated. */
interface FramedCsvRow {
  user_id: string
  first_name: string
  artworks_viewed: string
  artists_caught: string
  days_with_art: string
  busiest_month: string
  top_medium: string
  top_artist_slug: string
  top_artist_feature_artwork_slug: string
  hero_artwork_slugs: string
  fresh_discovery_artist_slugs: string
  gallery_first_artwork_slug: string
  gallery_newest_artwork_slug: string
  gallery_centerpiece_artwork_slug: string
  gallery_common_thread_artwork_slug: string
  recommended_artwork_slugs: string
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
  href
  image { ${IMAGE_FIELDS} }
`

const ARTIST_FIELDS = `
  slug
  name
  nationality
  href
  coverArtwork { image { ${IMAGE_FIELDS} } }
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

const splitSlugs = (value: string): string[] => {
  return value
    .split("|")
    .map(slug => slug.trim())
    .filter(Boolean)
}

const query = async <T>(graphql: string): Promise<T> => {
  const response = await fetch(METAPHYSICS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: graphql }),
  })

  const json = await response.json()

  if (json.errors?.length) {
    throw new Error(JSON.stringify(json.errors, null, 2))
  }

  return json.data
}

const toImage = (image: any): FramedImage | null => {
  if (!image?.url) return null

  const { url, aspectRatio, width, height } = image

  return { url, aspectRatio, width: width ?? null, height: height ?? null }
}

const fetchArtwork = async (slug: string): Promise<FramedArtwork> => {
  const { artwork } = await query<{ artwork: any }>(
    `{ artwork(id: ${JSON.stringify(slug)}) { ${ARTWORK_FIELDS} } }`
  )

  if (!artwork) throw new Error(`Artwork not found: ${slug}`)

  return {
    slug: artwork.slug,
    title: artwork.title,
    date: artwork.date ?? null,
    artistNames: artwork.artistNames,
    partner: artwork.partner ? { name: artwork.partner.name } : null,
    saleMessage: artwork.saleMessage ?? null,
    image: toImage(artwork.image),
    href: artwork.href,
  }
}

const fetchArtist = async (slug: string): Promise<FramedArtist> => {
  const { artist } = await query<{ artist: any }>(
    `{ artist(id: ${JSON.stringify(slug)}) { ${ARTIST_FIELDS} } }`
  )

  if (!artist) throw new Error(`Artist not found: ${slug}`)

  return {
    slug: artist.slug,
    name: artist.name,
    nationality: artist.nationality ?? null,
    href: artist.href,
    image: toImage(artist.coverArtwork?.image),
  }
}

const buildFixture = async (row: FramedCsvRow): Promise<FramedFixture> => {
  const [
    hero,
    topArtist,
    featureArtwork,
    freshDiscoveries,
    firstDiscovery,
    newestAddition,
    centerpiece,
    commonThread,
    recommendations,
  ] = await Promise.all([
    Promise.all(splitSlugs(row.hero_artwork_slugs).map(fetchArtwork)),
    fetchArtist(row.top_artist_slug),
    fetchArtwork(row.top_artist_feature_artwork_slug),
    Promise.all(splitSlugs(row.fresh_discovery_artist_slugs).map(fetchArtist)),
    fetchArtwork(row.gallery_first_artwork_slug),
    fetchArtwork(row.gallery_newest_artwork_slug),
    fetchArtwork(row.gallery_centerpiece_artwork_slug),
    fetchArtwork(row.gallery_common_thread_artwork_slug),
    Promise.all(splitSlugs(row.recommended_artwork_slugs).map(fetchArtwork)),
  ])

  return {
    user: {
      firstName: row.first_name,
      artworksViewed: Number(row.artworks_viewed),
      artistsCaught: Number(row.artists_caught),
      daysWithArt: Number(row.days_with_art),
      busiestMonth: row.busiest_month,
      topMedium: row.top_medium,
    },
    hero,
    topArtist: { artist: topArtist, featureArtwork },
    freshDiscoveries,
    galleryWall: { firstDiscovery, newestAddition, centerpiece, commonThread },
    recommendations,
  }
}

const main = async () => {
  const [csvPath = join(FIXTURES_DIR, "framed2026.sample.csv"), userId] =
    process.argv.slice(2)

  const rows = parseCsv(
    readFileSync(csvPath, "utf8")
  ) as unknown as FramedCsvRow[]

  const row = userId
    ? rows.find(candidate => {
        return candidate.user_id === userId
      })
    : rows[0]

  if (!row) throw new Error(`No CSV row found${userId ? ` for ${userId}` : ""}`)

  const fixture = await buildFixture(row)

  writeFileSync(OUTPUT_PATH, `${JSON.stringify(fixture, null, 2)}\n`)
  process.stdout.write(`Wrote ${OUTPUT_PATH}\n`)
}

main().catch(error => {
  process.stderr.write(`${error.stack ?? error}\n`)
  process.exit(1)
})
