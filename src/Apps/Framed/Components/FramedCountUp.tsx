import { Box, VisuallyHidden } from "@artsy/palette"
import { useFramedCountUp } from "Apps/Framed/hooks/useFramedCountUp"
import type * as React from "react"

interface FramedCountUpProps {
  /** Already formatted for display: “1,284”, “<10” or “October” */
  display: string
}

/**
 * A stat that counts up when it scrolls into view. Only plain numbers
 * animate; “<10” and month names show as they are.
 *
 * The final value is laid out invisibly to hold the width, and the counting
 * value is drawn over it, so the columns and their dividers don’t move while
 * the digits change.
 */
export const FramedCountUp: React.FC<FramedCountUpProps> = ({ display }) => {
  const target = parseCount(display)
  const { ref, value } = useFramedCountUp({ target })

  if (target === null || value === null) {
    return <span>{display}</span>
  }

  return (
    <Box as="span" ref={ref} position="relative" display="inline-block">
      <VisuallyHidden>{display}</VisuallyHidden>
      <Box as="span" aria-hidden="true" style={{ visibility: "hidden" }}>
        {display}
      </Box>
      <Box
        as="span"
        aria-hidden="true"
        position="absolute"
        top={0}
        left={0}
        data-testid="framed-count-up"
      >
        {value.toLocaleString("en-US")}
      </Box>
    </Box>
  )
}

const parseCount = (display: string): number | null => {
  if (!/^[\d,]+$/.test(display)) return null
  return Number(display.replace(/,/g, ""))
}
