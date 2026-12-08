import { useRouter } from "System/Hooks/useRouter"
import { createContext, useContext, useEffect, useMemo, useState } from "react"

export interface NavigationHistoryContextType {
  // Array of paths visited in order of visit
  history: string[]
  addPath: (path: string) => void
  clearHistory: () => void
  previousPath: string | undefined
}

const NavigationHistoryContext = createContext<NavigationHistoryContextType>({
  history: [],
  addPath: () => {},
  clearHistory: () => {},
  previousPath: undefined,
})

/**
 * Provider component for NavigationHistoryContext
 */
export const NavigationHistoryProvider: React.FC<
  React.PropsWithChildren<unknown>
> = ({ children }) => {
  const [history, setHistory] = useState<string[]>([])
  const { match } = useRouter()

  // Track navigation changes
  useEffect(() => {
    if (!match?.location?.pathname) return

    const currentPath = match.location.pathname

    setHistory(prevHistory => {
      // Don't add duplicate consecutive paths
      if (
        prevHistory.length > 0 &&
        prevHistory[prevHistory.length - 1] === currentPath
      ) {
        return prevHistory
      }
      return [...prevHistory, currentPath]
    })
  }, [match?.location?.pathname])

  const addPath = (path: string) => {
    setHistory(prevHistory => {
      // Don't add duplicate consecutive paths
      if (
        prevHistory.length > 0 &&
        prevHistory[prevHistory.length - 1] === path
      ) {
        return prevHistory
      }
      return [...prevHistory, path]
    })
  }

  const clearHistory = () => {
    setHistory([])
  }

  const previousPath = useMemo(() => {
    return history[history.length - 2]
  }, [history])

  return (
    <NavigationHistoryContext.Provider
      value={{
        history,
        addPath,
        clearHistory,
        previousPath,
      }}
    >
      {children}
    </NavigationHistoryContext.Provider>
  )
}

/**
 * Hook to access the navigation history
 */
export const useNavigationHistory = (): NavigationHistoryContextType => {
  const context = useContext(NavigationHistoryContext)

  if (context === undefined) {
    throw new Error(
      "useNavigationHistory must be used within a NavigationHistoryProvider",
    )
  }

  return context
}
