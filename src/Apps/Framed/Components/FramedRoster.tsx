import { Box, Button, CSSGrid, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import { FramedTextLink } from "Apps/Framed/Components/FramedTextLink"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import {
  FRAMED_COLORS,
  SECTION_GAP,
  SECTION_PADDING,
} from "Apps/Framed/Utils/framedConstants"
import { getArtistLastName } from "Apps/Framed/Utils/getArtistLastName"
import type { FramedArtist, FramedArtwork } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"

interface FramedRosterProps {
  /** Null hides the top-artist panel */
  topArtist: FramedArtist | null
  featureArtwork: FramedArtwork | null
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

      {/* Desktop: text and button beside the image. Mobile: the image runs
          full width between the text and a centred button. */}
      {topArtist && (
        <CSSGrid
          gridTemplateColumns={["1fr", "1fr 240px"]}
          gridTemplateAreas={[
            `"text" "image" "button"`,
            `"text image" "button image"`,
          ]}
          alignItems="center"
          gridColumnGap={2}
          gridRowGap={2}
          p={2}
          bg={FRAMED_COLORS.paleBlue}
        >
          <Flex flexDirection="column" gap={1} gridArea="text" alignSelf="end">
            <Text variant={["lg-display", "xl"]}>Your Top Artist of 2026</Text>
            <Text variant="sm" color="mono60">
              The one you returned to again and again.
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
          </Flex>

          <Box gridArea="image">
            <FramedImageBox
              image={featureArtwork?.image ?? null}
              // The artist section links to the artist, not the work
              href={topArtist.href}
              alt={
                featureArtwork
                  ? framedAlt(featureArtwork)
                  : `Artwork by ${topArtist.name}`
              }
              maxSize={{ width: 600, height: 340 }}
              width="100%"
              height={[320, 340]}
            />
          </Box>

          <Box
            gridArea="button"
            alignSelf="start"
            justifySelf={["center", "start"]}
          >
            <Button
              // @ts-ignore -- Palette's Button doesn't type polymorphic `as` props
              as={RouterLink}
              to={topArtist.href}
              variant="secondaryBlack"
              size="large"
            >
              See {getArtistLastName(topArtist.name)}’s Work
            </Button>
          </Box>
        </CSSGrid>
      )}

      <Flex flexDirection="column" gap={1} textAlign="center" mt={2}>
        <Text as="h3" variant={["md", "lg-display"]}>
          Fresh Discoveries
        </Text>
        <Text variant="sm" color="mono60">
          New artists who caught your eye this year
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
                href={artist.href}
                maxSize={{ width: 187, height: 212 }}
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
