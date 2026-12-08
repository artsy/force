export interface AuthorPathData {
  slug?: string | null
  name: string
  internalID: string
}

export const getAuthorPath = (author: AuthorPathData): string => {
  const slug = author.slug || author.internalID
  return `/articles/author/${slug}`
}
