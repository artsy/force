import ArtsyLogoIcon from "@artsy/icons/ArtsyLogoIcon"
import { Box, Flex, Separator, Text } from "@artsy/palette"
import { FRAMED_COLORS } from "Apps/Framed/Components/FramedShared"
import { RouterLink } from "System/Components/RouterLink"
import { useDeviceDetection } from "Utils/Hooks/useDeviceDetection"
import type * as React from "react"

export const FramedClosing: React.FC = () => {
  return (
    <Box as="section" bg={FRAMED_COLORS.ink} p={4} textAlign="center">
      <Text variant={["lg-display", "xl"]} color="mono0">
        Here’s to another
        <br />
        <Box as="span" color={FRAMED_COLORS.cyan}>
          year of art.
        </Box>
      </Text>
    </Box>
  )
}

/**
 * Email-style sign-off. The site footer is kept below the page, so the
 * address and unsubscribe/preferences lines from the email are dropped.
 */
export const FramedFooter: React.FC = () => {
  const { downloadAppUrl } = useDeviceDetection()

  return (
    <Flex
      as="footer"
      flexDirection="column"
      alignItems="center"
      gap={1}
      py={4}
      px={[2, 4]}
      textAlign="center"
    >
      <ArtsyLogoIcon height={20} width={59} aria-label="Artsy" />

      <Text variant="sm" mt={1}>
        Get the app, get the art.
      </Text>

      <RouterLink to={downloadAppUrl} inline textDecoration="underline">
        <Text as="span" variant="sm">
          Download Artsy for iOS and Android
        </Text>
      </RouterLink>

      <Separator borderColor="mono10" my={2} />

      <Text variant="xs" color="mono60">
        © 2026 Artsy. All rights reserved.
      </Text>
    </Flex>
  )
}
