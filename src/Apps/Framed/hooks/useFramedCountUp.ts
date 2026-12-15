import { useEffect, useRef, useState } from "react"

const DURATION_MS = 1200

interface UseFramedCountUpParams {
  /** The final value; `null` for a value that shouldn’t animate (“<10”) */
  target: number | null
}

/**
 * Counts a stat up from 0 the first time it scrolls into view.
 *
 * The server renders the final value, so the number is right without
 * JavaScript. Without IntersectionObserver, or when the user prefers reduced
 * motion, the final value stays put.
 */
export const useFramedCountUp = ({ target }: UseFramedCountUpParams) => {
  const ref = useRef<HTMLSpanElement | null>(null)
  const [value, setValue] = useState(target)

  useEffect(() => {
    const element = ref.current

    if (target === null || !element) return
    if (typeof IntersectionObserver === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return

    let frame = 0
    setValue(0)

    const animate = (startedAt: number) => {
      const tick = (now: number) => {
        const progress = Math.min((now - startedAt) / DURATION_MS, 1)
        const eased = 1 - (1 - progress) ** 3

        setValue(Math.round(target * eased))

        if (progress < 1) frame = requestAnimationFrame(tick)
      }

      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(
      entries => {
        if (!entries.some(entry => entry.isIntersecting)) return

        observer.disconnect()
        animate(performance.now())
      },
      { threshold: 0.5 }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target])

  return { ref, value }
}
