import { Box, Flex, Text } from "@artsy/palette"
import { FramedStoryCanvas } from "Apps/Framed/Components/Stories/FramedStoryCanvas"
import { FramedStoryWork } from "Apps/Framed/Components/Stories/FramedStoryWork"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import type { FramedPageData } from "Apps/Framed/framedTypes"
import type * as React from "react"

interface FramedStoryFreshDiscoveriesProps {
  data: FramedPageData
}

export const FramedStoryFreshDiscoveries: React.FC<
  FramedStoryFreshDiscoveriesProps
> = ({ data }) => {
  const { freshDiscoveries } = data

  return (
    <FramedStoryCanvas bg={FRAMED_COLORS.paleBlue}>
      <Text fontSize="40px" lineHeight="44px">
        Fresh Discoveries
      </Text>
      <Text variant="md" mt={1}>
        New artists who caught your eye this year
      </Text>

      <Flex
        flexDirection="column"
        gap="20px"
        mt={2}
        pt={4}
        width={380}
        borderTop="1px solid"
        borderColor={FRAMED_COLORS.sky}
      >
        {freshDiscoveries.slice(0, 3).map(artist => {
          return (
            <Flex key={artist.slug} alignItems="center" gap={2}>
              <FramedStoryWork
                image={artist.image}
                alt={`Artwork by ${artist.name}`}
                width={150}
                height={190}
                mat="mono0"
              />
              <Box textAlign="left">
                <Text
                  fontSize="34px"
                  lineHeight="40px"
                  color={FRAMED_COLORS.deepBlue}
                >
                  {artist.name}
                </Text>
                {artist.nationality && (
                  <Text variant="lg">{artist.nationality}</Text>
                )}
              </Box>
            </Flex>
          )
        })}
      </Flex>
    </FramedStoryCanvas>
  )
}
