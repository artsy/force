import { Text } from "@artsy/palette"
import { RouterLink } from "System/Components/RouterLink"
import type * as React from "react"

export interface FramedTextLinkProps {
  to: string
  variant?: "xs" | "sm"
  children: React.ReactNode
}

export const FramedTextLink: React.FC<FramedTextLinkProps> = ({
  to,
  variant = "xs",
  children,
}) => {
  return (
    <RouterLink to={to} inline textDecoration="underline">
      <Text as="span" variant={variant}>
        {children}
      </Text>
    </RouterLink>
  )
}
