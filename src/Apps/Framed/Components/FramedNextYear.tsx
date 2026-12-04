import { Box, Button, CSSGrid, Flex, Text } from "@artsy/palette"
import {
  FramedImageBox,
  FramedTextLink,
  SECTION_PADDING,
  framedAlt,
} from "Apps/Framed/Components/FramedShared"
import type { FramedArtwork } from "Apps/Framed/framedTypes"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"

interface FramedNextYearProps {
  artworks: FramedArtwork[]
}

export const FramedNextYear: React.FC<FramedNextYearProps> = ({ artworks }) => {
  return (
    <Flex
      as="section"
      flexDirection="column"
      alignItems="center"
      gap={[2, 4]}
      {...SECTION_PADDING}
    >
      <Box textAlign="center">
        <Text as="h2" variant="xl">
          On to 2027
        </Text>
        <Text variant="sm" color="mono60" maxWidth={460} mx="auto" mt={1}>
          A year of looking like that says something about your eye. 2027 is a
          chance to follow it somewhere new.
        </Text>
      </Box>

      <CSSGrid
        gridTemplateColumns={["1fr", "repeat(3, 1fr)"]}
        gridGap={2}
        width="100%"
      >
        {artworks.map(artwork => {
          const { slug, title, date, artistNames, partner, saleMessage, href } =
            artwork

          return (
            <Flex key={slug} flexDirection={["row", "column"]} gap={[2, 1]}>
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
                <Box mt={1}>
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
    </Flex>
  )
}
