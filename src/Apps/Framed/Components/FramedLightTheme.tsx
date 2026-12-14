import { Box, Theme } from "@artsy/palette"
import type * as React from "react"

interface FramedLightThemeProps {
  children: React.ReactNode
}

/**
 * Framed paints fixed campaign colours (ink, cream, pale blue), so its text
 * and controls must keep light-theme tokens even for users who chose the
 * Dark theme, where `mono0` and `mono100` swap. The colour on the wrapper
 * stops text with no colour of its own inheriting the dark body's.
 */
export const FramedLightTheme: React.FC<FramedLightThemeProps> = ({
  children,
}) => {
  return (
    <Theme theme="light">
      <Box color="mono100">{children}</Box>
    </Theme>
  )
}
