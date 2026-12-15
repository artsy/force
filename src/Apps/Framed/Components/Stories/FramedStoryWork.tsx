import { Box, Text } from "@artsy/palette"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import type { FramedImage } from "Apps/Framed/framedTypes"
import type * as React from "react"

export interface FramedStoryWorkProps {
  image: FramedImage | null
  alt: string
  width: number
  height: number
  /** Mat colour around the image */
  mat: string
  artist?: string
  title?: string
  /** Caption colour; titles take a lighter tone */
  isDark?: boolean
}

/** A work in a simple frame with an optional artist and title caption */
export const FramedStoryWork: React.FC<FramedStoryWorkProps> = ({
  image,
  alt,
  width,
  height,
  mat,
  artist,
  title,
  isDark = false,
}) => {
  return (
    <Box width={width} data-testid="framed-story-work">
      <Box bg={mat} p="10px" border="1px solid" borderColor="mono30">
        <FramedImageBox
          image={image}
          alt={alt}
          maxSize={{ width: width - 22, height: height - 22 }}
          width="100%"
          height={height - 22}
          isLazy={false}
        />
      </Box>
      {artist && (
        <Text variant="xs" fontWeight="medium" mt={1}>
          {artist}
        </Text>
      )}
      {title && (
        <Text
          variant="xs"
          color={isDark ? "mono30" : "mono60"}
          fontStyle="italic"
          overflow="hidden"
          style={{ textOverflow: "ellipsis", whiteSpace: "nowrap" }}
        >
          {title}
        </Text>
      )}
    </Box>
  )
}
