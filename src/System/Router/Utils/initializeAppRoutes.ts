import { registerAppRoutes } from "System/Router/Utils/routeUtils"
import { getAppRoutes } from "routes"

export const initializeAppRoutes = (): void => {
  registerAppRoutes(getAppRoutes)
}
