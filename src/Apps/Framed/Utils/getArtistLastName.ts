/**
 * The name used in “See {last name}’s Work”: the last word of the artist’s
 * name (“Yayoi Kusama” → “Kusama”), or the whole name for single names
 * (“Diambe”).
 */
export const getArtistLastName = (name: string): string => {
  const words = name.trim().split(/\s+/)
  return words[words.length - 1] ?? name
}
