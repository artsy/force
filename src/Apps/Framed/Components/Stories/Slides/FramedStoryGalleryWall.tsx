import { CSSGrid, Text } from "@artsy/palette"
import { FramedStoryCanvas } from "Apps/Framed/Components/Stories/FramedStoryCanvas"
import { FramedStoryWork } from "Apps/Framed/Components/Stories/FramedStoryWork"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import type { FramedArtwork, FramedPageData } from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedStoryGalleryWallProps {
  data: FramedPageData
}

export const FramedStoryGalleryWall: React.FC<FramedStoryGalleryWallProps> = ({
  data,
}) => {
  const { firstDiscovery, newestAddition, centerpiece, commonThread } =
    data.galleryWall
  const works = [
    firstDiscovery,
    newestAddition,
    centerpiece,
    commonThread,
  ].filter((artwork): artwork is FramedArtwork => Boolean(artwork))

  return (
    <FramedStoryCanvas bg={FRAMED_COLORS.ink} isDark hasOrnateFrame>
      <Text fontSize="36px" lineHeight="40px">
        Your Gallery Wall
      </Text>

      <CSSGrid
        mt={4}
        p="20px"
        width={420}
        bg={FRAMED_COLORS.cream}
        color="mono100"
        gridTemplateColumns="repeat(2, 180px)"
        justifyContent="center"
        gridColumnGap="20px"
        gridRowGap="30px"
      >
        {works.map((artwork, index) => {
          return (
            <FramedStoryWork
              // The same work may fill two slots
              key={`${index}-${artwork.slug}`}
              image={artwork.image}
              alt={framedAlt(artwork)}
              width={180}
              // Short enough that the caption clears the frame’s bottom ornament
              height={185}
              mat="mono0"
              artist={artwork.artistNames}
              title={artwork.title}
            />
          )
        })}
      </CSSGrid>

      <Text variant="md" color={FRAMED_COLORS.sky} mt={4}>
        {getCaption(works.length)}
      </Text>
    </FramedStoryCanvas>
  )
}

const COUNT_WORDS = ["One", "Two", "Three", "Four"]

const getCaption = (count: number): string => {
  const word = COUNT_WORDS[count - 1] ?? String(count)
  const noun = count === 1 ? "work" : "works"

  return `${word} ${noun} that stayed with you`
}
