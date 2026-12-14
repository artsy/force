import { Box, type BoxProps, Image } from "@artsy/palette"
import type { FramedImage } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import { cropped } from "Utils/resized"
import type * as React from "react"

export interface FramedImageBoxProps extends BoxProps {
  image: FramedImage | null
  alt: string
  /** Pixel size the image is cropped to (1x; a 2x srcSet is added) */
  crop: { width: number; height: number }
  /** Makes the image a link, e.g. to the artwork or artist page */
  href?: string
  /** Above-the-fold images (the header) load straight away */
  isLazy?: boolean
  /** Only for `aspectRatio`, which Palette's Box has no prop for */
  style?: React.CSSProperties
}

/**
 * A box filled edge to edge with a cropped image. Images go through Force's
 * `cropped` resizer rather than hot-linking originals.
 */
export const FramedImageBox: React.FC<FramedImageBoxProps> = ({
  image,
  alt,
  crop,
  href,
  isLazy = true,
  ...rest
}) => {
  const sized = image ? cropped(image.url, crop) : null

  const box = (
    <Box bg="mono10" overflow="hidden" flexShrink={0} {...rest}>
      {sized && (
        <Image
          src={sized.src}
          srcSet={sized.srcSet}
          alt={alt}
          width="100%"
          height="100%"
          lazyLoad={isLazy}
          // Story slides are captured into a picture, which needs CORS images
          crossOrigin="anonymous"
          style={{ display: "block", objectFit: "cover" }}
        />
      )}
    </Box>
  )

  if (!href) return box

  return (
    <RouterLink to={href} display="block" textDecoration="none">
      {box}
    </RouterLink>
  )
}
