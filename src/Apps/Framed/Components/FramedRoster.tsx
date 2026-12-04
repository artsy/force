import { Box, Button, CSSGrid, Flex, Text } from "@artsy/palette"
import {
  FRAMED_COLORS,
  FramedImageBox,
  FramedTextLink,
  SECTION_PADDING,
  framedAlt,
} from "Apps/Framed/Components/FramedShared"
import type { FramedArtist, FramedArtwork } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"

interface FramedRosterProps {
  topArtist: FramedArtist
  featureArtwork: FramedArtwork
  freshDiscoveries: FramedArtist[]
}

export const FramedRoster: React.FC<FramedRosterProps> = ({
  topArtist,
  featureArtwork,
  freshDiscoveries,
}) => {
  return (
    <Flex as="section" flexDirection="column" gap={[2, 4]} {...SECTION_PADDING}>
      <Text as="h2" variant="xl" textAlign="center">
        Your Artist Roster
      </Text>

      <Flex
        flexDirection={["column", "row"]}
        gap={2}
        p={2}
        bg={FRAMED_COLORS.feature}
      >
        <Flex flexDirection="column" flex={1} justifyContent="space-between">
          <Box>
            <Text variant="xs" color="mono60">
              Your top artist of the year
            </Text>
            <Text variant="lg-display">Above your mantelpiece</Text>
            <Text variant="xl" color="blue100" mt={1}>
              {topArtist.name}
            </Text>
            {topArtist.nationality && (
              <Text variant="sm" color="mono60">
                {topArtist.nationality}
              </Text>
            )}
          </Box>

          <Button
            // @ts-ignore -- Palette's Button doesn't type polymorphic `as` props
            as={RouterLink}
            to={topArtist.href}
            variant="secondaryBlack"
            size="large"
            mt={2}
            alignSelf="flex-start"
          >
            See {topArtist.name}’s Work
          </Button>
        </Flex>

        <FramedImageBox
          image={featureArtwork.image}
          alt={framedAlt(featureArtwork)}
          crop={{ width: 240, height: 340 }}
          width={["100%", 240]}
          height={[320, 340]}
        />
      </Flex>

      <Box textAlign="center">
        <Text variant="lg-display">Fresh Discoveries</Text>
        <Text variant="sm" color="mono60">
          Three new artists you followed in 2026
        </Text>
      </Box>

      <CSSGrid gridTemplateColumns={["1fr", "repeat(3, 1fr)"]} gridGap={2}>
        {freshDiscoveries.map(artist => {
          return (
            <Flex
              key={artist.slug}
              flexDirection={["row", "column"]}
              gap={[2, 1]}
            >
              <FramedImageBox
                image={artist.image}
                alt={`Artwork by ${artist.name}`}
                crop={{ width: 200, height: 200 }}
                width={[120, "100%"]}
                height={[150, 200]}
              />

              <Box>
                <Text variant="sm">{artist.name}</Text>
                {artist.nationality && (
                  <Text variant="xs" color="mono60">
                    {artist.nationality}
                  </Text>
                )}
                <Box mt={1}>
                  <FramedTextLink to={artist.href}>
                    Explore Works
                  </FramedTextLink>
                </Box>
              </Box>
            </Flex>
          )
        })}
      </CSSGrid>
    </Flex>
  )
}
