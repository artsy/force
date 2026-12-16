import { ActionType, type ContextModule } from "@artsy/cohesion"
import CheckmarkFillIcon from "@artsy/icons/CheckmarkFillIcon"
import { Flex, Text } from "@artsy/palette"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"
import { useTracking } from "react-tracking"

export const BUYER_GUARANTEE_URL =
  "https://support.artsy.net/s/article/The-Artsy-Guarantee"

interface BuyerGuaranteeProps {
  contextModule: ContextModule
  contextPageOwnerType: string
}

export const BuyerGuarantee: React.FC<
  React.PropsWithChildren<BuyerGuaranteeProps>
> = ({ contextModule, contextPageOwnerType }) => {
  const { trackEvent } = useTracking()

  const handleClick = () => {
    if (contextModule && contextPageOwnerType) {
      trackEvent({
        action: ActionType.clickedBuyerProtection,
        context_module: contextModule,
        context_page_owner_type: contextPageOwnerType,
      })
    }
  }

  return (
    <Flex p={2} my={1} backgroundColor="mono5" data-testid="buyerGuarantee">
      <CheckmarkFillIcon mr={1} />
      <Flex flexDirection="column">
        <Text fontWeight="bold" variant="sm-display">
          Your purchase is protected.
        </Text>
        <Text variant="xs" color="mono60">
          Learn more about{" "}
          <RouterLink
            inline
            target="_blank"
            rel="noopener noreferrer"
            to={BUYER_GUARANTEE_URL}
            onClick={handleClick}
          >
            Artsy’s Buyer Guarantee
          </RouterLink>
          .
        </Text>
      </Flex>
    </Flex>
  )
}
