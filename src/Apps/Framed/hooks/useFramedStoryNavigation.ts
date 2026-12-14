import { useCallback, useEffect, useReducer } from "react"

export const FRAMED_STORY_SLIDE_DURATION = 6000

interface State {
  index: number
  isPaused: boolean
}

type Event =
  | { type: "NEXT" }
  | { type: "PREVIOUS" }
  | { type: "GO_TO"; index: number }
  | { type: "PAUSE" }
  | { type: "RESUME" }

const createReducer = (count: number) => {
  const clamp = (index: number) => {
    return Math.min(Math.max(index, 0), Math.max(count - 1, 0))
  }

  return (state: State, event: Event): State => {
    switch (event.type) {
      case "NEXT":
        return { ...state, index: clamp(state.index + 1) }
      case "PREVIOUS":
        return { ...state, index: clamp(state.index - 1) }
      case "GO_TO":
        return { ...state, index: clamp(event.index) }
      case "PAUSE":
        return { ...state, isPaused: true }
      case "RESUME":
        return { ...state, isPaused: false }
    }
  }
}

interface UseFramedStoryNavigationParams {
  count: number
}

export const useFramedStoryNavigation = ({
  count,
}: UseFramedStoryNavigationParams) => {
  const [{ index, isPaused }, send] = useReducer(createReducer(count), {
    index: 0,
    isPaused: false,
  })

  const isLast = index >= count - 1

  // biome-ignore lint/correctness/useExhaustiveDependencies: `index` restarts the timer on every slide change, so each slide gets its full time
  useEffect(() => {
    if (isPaused || isLast) return

    const timer = setTimeout(() => {
      send({ type: "NEXT" })
    }, FRAMED_STORY_SLIDE_DURATION)

    return () => {
      clearTimeout(timer)
    }
  }, [index, isPaused, isLast])

  const next = useCallback(() => send({ type: "NEXT" }), [])
  const previous = useCallback(() => send({ type: "PREVIOUS" }), [])
  const goTo = useCallback(
    (to: number) => send({ type: "GO_TO", index: to }),
    []
  )
  const pause = useCallback(() => send({ type: "PAUSE" }), [])
  const resume = useCallback(() => send({ type: "RESUME" }), [])

  return { index, isPaused, next, previous, goTo, pause, resume }
}
