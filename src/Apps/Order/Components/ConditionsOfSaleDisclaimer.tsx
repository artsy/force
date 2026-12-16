import { Text, type TextProps } from "@artsy/palette"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"

interface Props {
  textProps?: Partial<TextProps>
}

export const ConditionsOfSaleDisclaimer: React.FC<
  React.PropsWithChildren<Props>
> = ({ textProps }) => {
  return (
    <Text variant="xs" color="mono60" {...textProps}>
      By clicking Submit, I agree to Artsy’s{" "}
      <RouterLink inline to="/terms" target="_blank">
        General Terms and Conditions of Sale.
      </RouterLink>
    </Text>
  )
}
