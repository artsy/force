import { Box, type BoxProps } from "@artsy/palette"
import type { FramedImage } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import { resize } from "Utils/resizer"
import type * as React from "react"

export interface FramedImageBoxProps extends BoxProps {
  image: FramedImage | null
  alt: string
  /** The largest size the box is drawn at, in CSS pixels, across breakpoints */
  maxSize: { width: number; height: number }
  /** Makes the image a link, e.g. to the artwork or artist page */
  href?: string
  /** Above-the-fold images (the header) load straight away */
  isLazy?: boolean
  /** Only for `aspectRatio`, which Palette's Box has no prop for */
  style?: React.CSSProperties
}

/**
 * A box filled edge to edge with an image. Images go through Force's resizer
 * rather than hot-linking originals.
 */
export const FramedImageBox: React.FC<FramedImageBoxProps> = ({
  image,
  alt,
  maxSize,
  href,
  isLazy = true,
  ...rest
}) => {
  const sized = image ? sizeToCover({ image, maxSize }) : null

  const box = (
    <Box bg="mono10" overflow="hidden" flexShrink={0} {...rest}>
      {sized && (
        // A plain <img>, not Palette’s Image: that one hides itself when it
        // judges a load failed, and on iOS WebKit it judged loaded story
        // images failed, leaving them blank
        <img
          src={sized.src}
          srcSet={sized.srcSet}
          alt={alt}
          loading={isLazy ? "lazy" : undefined}
          // Story slides are captured into a picture, which needs CORS images
          crossOrigin="anonymous"
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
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

// Phones are often 3x screens, so a 2x picture still looks soft there
const DENSITIES = [1, 2, 3]

/**
 * Resizes the work at its own shape, wide enough that `object-fit: cover`
 * fills the box at its largest without scaling the picture up. A fixed crop
 * blurred whenever the box was drawn larger, or at another shape, than the
 * crop.
 */
const sizeToCover = ({
  image,
  maxSize,
}: {
  image: FramedImage
  maxSize: { width: number; height: number }
}) => {
  const { url, aspectRatio } = image
  const width = Math.ceil(
    Math.max(maxSize.width, maxSize.height * (aspectRatio || 1)),
  )

  const [src, ...rest] = DENSITIES.map(density => {
    return resize(url, { width: width * density, quality: 85 })
  })

  const srcSet = [src, ...rest]
    .map((sizedUrl, index) => {
      return `${sizedUrl} ${DENSITIES[index]}x`
    })
    .join(", ")

  return { src, srcSet }
}
