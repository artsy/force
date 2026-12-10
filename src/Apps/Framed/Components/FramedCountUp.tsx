import { useFramedCountUp } from "Apps/Framed/hooks/useFramedCountUp"
import type * as React from "react"

interface FramedCountUpProps {
  /** Already formatted for display: “1,284”, “<10” or “October” */
  display: string
}

/**
 * A stat that counts up when it scrolls into view. Only plain numbers
 * animate; “<10” and month names show as they are.
 */
export const FramedCountUp: React.FC<FramedCountUpProps> = ({ display }) => {
  const target = parseCount(display)
  const { ref, value } = useFramedCountUp({ target })

  if (target === null || value === null) {
    return <span>{display}</span>
  }

  return (
    <span ref={ref} aria-label={display}>
      <span aria-hidden="true">{value.toLocaleString("en-US")}</span>
    </span>
  )
}

const parseCount = (display: string): number | null => {
  if (!/^[\d,]+$/.test(display)) return null
  return Number(display.replace(/,/g, ""))
}
