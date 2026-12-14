import { ContextModule } from "@artsy/cohesion"
import ArtsyMarkIcon from "@artsy/icons/ArtsyMarkIcon"
import { Flex, Separator, Text } from "@artsy/palette"
import { FramedBand } from "Apps/Framed/Components/FramedBand"
import { FRAMED_COLORS } from "Apps/Framed/Utils/framedConstants"
import { DownloadAppBadges } from "Components/DownloadAppBadges/DownloadAppBadges"
import { RouterLink } from "System/Components/RouterLink"
import { useDeviceDetection } from "Utils/Hooks/useDeviceDetection"
import type * as React from "react"

const LINKS = [
  { label: "Buy on Artsy", to: "/collect" },
  {
    label: "Artsy for Galleries",
    to: "https://partners.artsy.net/gallery-partnerships",
  },
  { label: "Update Preferences", to: "/unsubscribe" },
]

/**
 * The email’s sign-off. “Unsubscribe” is folded into “Update Preferences”,
 * which opens the same page on the web.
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
        <ArtsyMarkIcon height={30} width={30} aria-label="Artsy" />

        <Text variant="sm">Get the app, get the art.</Text>

        <RouterLink to={downloadAppUrl} inline textDecoration="underline">
          <Text as="span" variant="xs">
            Download Artsy for iOS and Android
          </Text>
        </RouterLink>

        <DownloadAppBadges contextModule={ContextModule.footer} mt={1} />
      </Flex>

      <Separator borderColor={FRAMED_COLORS.paleBlue} />

      <Flex flexDirection="column" alignItems="center" gap={0.5}>
        {LINKS.map(link => {
          return (
            <RouterLink key={link.label} to={link.to} inline>
              <Text as="span" variant="xs">
                {link.label}
              </Text>
            </RouterLink>
          )
        })}
      </Flex>

      <Text variant="xs" color="mono60">
        401 Broadway, New York, NY 10013
      </Text>
    </FramedBand>
  )
}
