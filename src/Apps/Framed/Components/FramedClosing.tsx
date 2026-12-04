import { Box, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import type * as React from "react"

export const FramedClosing: React.FC = () => {
  return (
    <FramedBand band={FRAMED_COLORS.ink} p={4} textAlign="center">
      <Text variant={["lg-display", "xl"]} color="mono0">
        Here’s to another
        <br />
        <Box as="span" color={FRAMED_COLORS.cyan}>
          year of art.
        </Box>
      </Text>
    </FramedBand>
  )
}
