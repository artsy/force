import { Box, Button, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import { FramedTextLink } from "Apps/Framed/Components/FramedTextLink"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import {
  FRAMED_COLORS,
  SECTION_GAP,
  SECTION_PADDING,
} from "Apps/Framed/Utils/framedConstants"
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
    <FramedBand gap={SECTION_GAP} {...SECTION_PADDING}>
      <Text as="h2" variant={["lg-display", "xl"]} textAlign="center">
        Your Artist Roster
      </Text>

      <Flex
        flexDirection={["column", "row"]}
        alignItems={["stretch", "center"]}
        gap={2}
        p={2}
        bg={FRAMED_COLORS.paleBlue}
      >
        <Flex flexDirection="column" flex={1} gap={1}>
          <Text variant={["md", "lg-display"]}>Your Top Artist of 2026</Text>
          <Text variant="xs" color="mono60">
            The artist you kept returning to
          </Text>

          <Box mt={1}>
            <Text variant="xl" color={FRAMED_COLORS.deepBlue}>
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
            mt={1}
            alignSelf="flex-start"
          >
            See {topArtist.name}’s Work
          </Button>
        </Flex>

        <FramedImageBox
          image={featureArtwork.image}
          alt={framedAlt(featureArtwork)}
          crop={{ width: 335, height: 340 }}
          width={["100%", 240]}
          height={[320, 340]}
        />
      </Flex>

      <Flex flexDirection="column" gap={1} textAlign="center" mt={2}>
        <Text as="h3" variant={["md", "lg-display"]}>
          Fresh Discoveries
        </Text>
        <Text variant="sm" color="mono60">
          You gravitated toward some great artists this year.
        </Text>
      </Flex>

      {/* Three columns at every size; a user with two new artists gets two,
          centred */}
      <Flex justifyContent="center" gap={[1, 2]}>
        {freshDiscoveries.map(artist => {
          return (
            <Flex
              key={artist.slug}
              flexDirection="column"
              gap={1}
              width={["calc((100% - 20px) / 3)", "calc((100% - 40px) / 3)"]}
            >
              <FramedImageBox
                image={artist.image}
                alt={`Artwork by ${artist.name}`}
                crop={{ width: 170, height: 212 }}
                width="100%"
                height={[130, 212]}
              />

              <Box>
                <Text variant="sm">{artist.name}</Text>
                {artist.nationality && (
                  <Text variant="xs" color="mono60">
                    {artist.nationality}
                  </Text>
                )}
                <Box mt={0.5}>
                  <FramedTextLink to={artist.href}>Browse Works</FramedTextLink>
                </Box>
              </Box>
            </Flex>
          )
        })}
      </Flex>
    </FramedBand>
  )
}
