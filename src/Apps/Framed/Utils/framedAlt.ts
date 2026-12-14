interface FramedAltParams {
  title: string
  artistNames: string
}

export const framedAlt = ({ title, artistNames }: FramedAltParams): string => {
  return `${title} by ${artistNames}`
}
