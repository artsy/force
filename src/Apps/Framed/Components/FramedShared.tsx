import {
  Box,
  type BoxProps,
  Flex,
  type FlexProps,
  Image,
  Text,
} from "@artsy/palette"
import type { FramedImage } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import { cropped } from "Utils/resized"
import type * as React from "react"

/**
 * Campaign colours. These are outside the Palette palette on purpose; the
 * spec allows raw hex for these only.
 */
export const FRAMED_COLORS = {
  ink: "#111111",
  cyan: "#40DFDE",
  yellow: "#FFD56B",
  stats: "#FFF6DC",
  feature: "#EAF7F5",
  galleryWall: "#FFF8E5",
} as const

/** Section padding: 60/40 desktop, 40/20 mobile */
export const SECTION_PADDING: Pick<BoxProps, "py" | "px"> = {
  py: [4, 6],
  px: [2, 4],
}

/** Gap between a section's blocks: 40 desktop; the design's 30 on mobile
 * isn't on Palette's space scale, so 20 */
export const SECTION_GAP: FlexProps["gap"] = [2, 4]

interface FramedBandProps extends FlexProps {
  /** Background colour; runs the full width of the viewport */
  band?: string
  children: React.ReactNode
}

/**
 * One section: a full-width background band holding a centred 600px column.
 * Extra props style the column (a flex column).
 */
export const FramedBand: React.FC<FramedBandProps> = ({
  band,
  children,
  ...rest
}) => {
  return (
    <Box as="section" bg={band} width="100%">
      <Flex flexDirection="column" maxWidth={600} mx="auto" {...rest}>
        {children}
      </Flex>
    </Box>
  )
}

interface FramedImageBoxProps extends BoxProps {
  image: FramedImage | null
  alt: string
  /** Pixel size the image is cropped to (1x; a 2x srcSet is added) */
  crop: { width: number; height: number }
  style?: React.CSSProperties
}

/**
 * A fixed- or responsive-size box filled edge to edge with a cropped image.
 * Images go through Force's `cropped` helper, never hot-linked originals.
 */
export const FramedImageBox: React.FC<FramedImageBoxProps> = ({
  image,
  alt,
  crop,
  ...rest
}) => {
  const sized = image ? cropped(image.url, crop) : null

  return (
    <Box bg="mono10" overflow="hidden" flexShrink={0} {...rest}>
      {sized && (
        <Image
          src={sized.src}
          srcSet={sized.srcSet}
          alt={alt}
          width="100%"
          height="100%"
          lazyLoad
          style={{ display: "block", objectFit: "cover" }}
        />
      )}
    </Box>
  )
}

export const framedAlt = ({
  title,
  artistNames,
}: {
  title: string
  artistNames: string
}) => {
  return `${title} by ${artistNames}`
}

interface FramedTextLinkProps {
  to: string
  variant?: "xs" | "sm"
  children: React.ReactNode
}

export const FramedTextLink: React.FC<FramedTextLinkProps> = ({
  to,
  variant = "xs",
  children,
}) => {
  return (
    <RouterLink to={to} inline textDecoration="underline">
      <Text as="span" variant={variant}>
        {children}
      </Text>
    </RouterLink>
  )
}
