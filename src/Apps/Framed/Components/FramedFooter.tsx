import ArtsyLogoIcon from "@artsy/icons/ArtsyLogoIcon"
import { Flex, Separator, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { RouterLink } from "System/Components/RouterLink"
import { useDeviceDetection } from "Utils/Hooks/useDeviceDetection"
import type * as React from "react"

/**
 * Email-style sign-off. The site footer is kept below the page, so the
 * address and unsubscribe/preferences lines from the email are dropped.
 */
export const FramedFooter: React.FC = () => {
  const { downloadAppUrl } = useDeviceDetection()

  return (
    <FramedBand
      alignItems="center"
      gap={2}
      py={4}
      px={[2, 4]}
      textAlign="center"
    >
      <Flex flexDirection="column" alignItems="center" gap={1}>
        <ArtsyLogoIcon height={20} width={59} aria-label="Artsy" />

        <Text variant="sm">Get the app, get the art.</Text>

        <RouterLink to={downloadAppUrl} inline textDecoration="underline">
          <Text as="span" variant="xs">
            Download Artsy for iOS and Android
          </Text>
        </RouterLink>
      </Flex>

      <Separator borderColor="mono10" />

      <Text variant="xs" color="mono60">
        © 2026 Artsy. All rights reserved.
      </Text>
    </FramedBand>
  )
}
