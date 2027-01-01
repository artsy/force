import { ContextModule } from "@artsy/cohesion"
import ShareIcon from "@artsy/icons/ShareIcon"
import { Box, Button, Flex, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FRAMED_COLORS, FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"
import { useFramedTracking } from "Apps/Framed/hooks/useFramedTracking"

export const FramedClosing: React.FC = () => {
  const { trackClickedShareButton } = useFramedTracking()

  return (
    <FramedBand band={FRAMED_COLORS.ink} p={4} textAlign="center">
      <Flex flexDirection="column" alignItems="center" gap={4}>
        <Text variant={["lg-display", "xl"]} color="mono0">
          Here’s to another
          <br />
          <Box as="span" color={FRAMED_COLORS.sky}>
            year of art.
          </Box>
        </Text>

        <Button
          // @ts-ignore -- Palette's Button doesn't type polymorphic `as` props
          as={RouterLink}
          to={FRAMED_PATHS.stories}
          onClick={() => {
            trackClickedShareButton(ContextModule.framedClosing)
          }}
          variant="primaryWhite"
          size="large"
          Icon={ShareIcon}
        >
          Share Your Year
        </Button>
      </Flex>
    </FramedBand>
  )
}
