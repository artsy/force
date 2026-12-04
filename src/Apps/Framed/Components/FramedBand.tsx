import { Box, Flex, type FlexProps } from "@artsy/palette"
import type * as React from "react"

export interface FramedBandProps extends FlexProps {
  /** Background colour; runs the full width of the viewport */
  band?: string
  children: React.ReactNode
}

/**
 * One section: a full-width background band holding a centred 600px column.
 * Extra props style the column (a flex column).
 */
export const FramedBand: React.FC<FramedBandProps> = ({
  band,
  children,
  ...rest
}) => {
  return (
    <Box as="section" bg={band} width="100%">
      <Flex flexDirection="column" maxWidth={600} mx="auto" {...rest}>
        {children}
      </Flex>
    </Box>
  )
}
