import { useCallback, useReducer } from "react"

/** How long each slide's progress bar takes to fill before the next slide */
export const FRAMED_STORY_SLIDE_DURATION = 6000

interface State {
  index: number
  /** Paused for a moment, e.g. while the pointer is on the slide */
  isPaused: boolean
  /** Paused by the pause button or Space until toggled off */
  isHeld: boolean
}

type Event =
  | { type: "NEXT" }
  | { type: "PREVIOUS" }
  | { type: "GO_TO"; index: number }
  | { type: "PAUSE" }
  | { type: "RESUME" }
  | { type: "TOGGLE_HOLD" }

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
      case "TOGGLE_HOLD":
        return { ...state, isHeld: !state.isHeld }
    }
  }
}

interface UseFramedStoryNavigationParams {
  count: number
}

export const useFramedStoryNavigation = ({
  count,
}: UseFramedStoryNavigationParams) => {
  const [{ index, isPaused, isHeld }, send] = useReducer(
    createReducer(count),
    { index: 0, isPaused: false, isHeld: false }
  )

  const next = useCallback(() => send({ type: "NEXT" }), [])
  const previous = useCallback(() => send({ type: "PREVIOUS" }), [])
  const goTo = useCallback(
    (to: number) => send({ type: "GO_TO", index: to }),
    []
  )
  const pause = useCallback(() => send({ type: "PAUSE" }), [])
  const resume = useCallback(() => send({ type: "RESUME" }), [])
  const toggleHold = useCallback(() => send({ type: "TOGGLE_HOLD" }), [])

  return {
    index,
    isPaused: isPaused || isHeld,
    isHeld,
    next,
    previous,
    goTo,
    pause,
    resume,
    toggleHold,
  }
}
