import { Box, Theme } from "@artsy/palette"
import type * as React from "react"

interface FramedLightThemeProps {
  children: React.ReactNode
}

/**
 * Framed paints fixed campaign colours (ink, cream, pale blue), so its text
 * and controls must keep light-theme tokens even for users who chose the
 * Dark theme, where `mono0` and `mono100` swap. The wrapper's colours stop
 * text with no colour of its own inheriting the dark body's, and give
 * sections with no band colour a light background instead of the dark body.
 */
export const FramedLightTheme: React.FC<FramedLightThemeProps> = ({
  children,
}) => {
  return (
    <Theme theme="light">
      <Box bg="mono0" color="mono100">
        {children}
      </Box>
    </Theme>
  )
}
