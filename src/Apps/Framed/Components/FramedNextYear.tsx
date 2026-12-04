import { Box, Button, CSSGrid, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"
import { FramedTextLink } from "Apps/Framed/Components/FramedTextLink"
import { framedAlt } from "Apps/Framed/Utils/framedAlt"
import { SECTION_GAP, SECTION_PADDING } from "Apps/Framed/Utils/framedConstants"
import type { FramedArtwork } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"

interface FramedNextYearProps {
  artworks: FramedArtwork[]
}

export const FramedNextYear: React.FC<FramedNextYearProps> = ({ artworks }) => {
  return (
    <FramedBand alignItems="center" gap={SECTION_GAP} {...SECTION_PADDING}>
      <Flex
        flexDirection="column"
        alignItems="center"
        gap={2}
        textAlign="center"
      >
        <Text as="h2" variant={["lg-display", "xl"]}>
          On to 2027
        </Text>
        <Text variant="sm" maxWidth={460}>
          A year of looking like that says something about your eye. 2027 is a
          chance to follow it somewhere new.
        </Text>
      </Flex>

      <CSSGrid
        gridTemplateColumns={["1fr", "repeat(3, 1fr)"]}
        gridGap={2}
        alignItems="start"
        width="100%"
      >
        {artworks.map(artwork => {
          const { slug, title, date, artistNames, partner, saleMessage, href } =
            artwork

          return (
            <Flex
              key={slug}
              flexDirection={["row", "column"]}
              alignItems={["center", "stretch"]}
              gap={[2, 1]}
            >
              <FramedImageBox
                image={artwork.image}
                alt={framedAlt(artwork)}
                crop={{ width: 200, height: 200 }}
                width={[120, "100%"]}
                height={[150, 200]}
              />

              <Box>
                <Text variant="xs">{artistNames}</Text>
                <Text variant="xs" color="mono60">
                  <i>{title}</i>
                  {date ? `, ${date}` : ""}
                </Text>
                {partner && (
                  <Text variant="xs" color="mono60">
                    {partner.name}
                  </Text>
                )}
                {saleMessage && <Text variant="xs">{saleMessage}</Text>}
                <Box mt={0.5}>
                  <FramedTextLink to={href}>View the work</FramedTextLink>
                </Box>
              </Box>
            </Flex>
          )
        })}
      </CSSGrid>

      <Button
        // @ts-ignore -- Palette's Button doesn't type polymorphic `as` props
        as={RouterLink}
        to="/"
        variant="primaryBlack"
        size="large"
      >
        See More for You
      </Button>
    </FramedBand>
  )
}
