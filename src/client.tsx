import "Server/webpackPublicPath"
import { loadableReady } from "@loadable/component"
import { dispatchHydrationError } from "Components/HydrationErrorOverlay"
import { setupAnalytics } from "Server/analytics/helpers"
import { patchDomForTranslation } from "System/Utils/patchDomForTranslation"
import { initBrowserFeatureFlagsContext } from "System/FeatureFlags/unleashClient"
import { setupClientRouter } from "System/Router/clientRouter"
import { initializeAppRoutes } from "System/Router/Utils/initializeAppRoutes"
import { setupSentryClient } from "System/Utils/setupSentryClient"
import { setupWebVitals } from "System/Utils/setupWebVitals"
import { hydrateRoot } from "react-dom/client"
import { getAppRoutes } from "routes"

initializeAppRoutes()
patchDomForTranslation()
setupAnalytics()
setupSentryClient()
setupWebVitals()

// Rehydrate app
;(async () => {
  const { ClientRouter } = await setupClientRouter({
    routes: getAppRoutes(),
    context: await initBrowserFeatureFlagsContext(),
  })

  loadableReady().then(() => {
    hydrateRoot(
      document.getElementById("root") as HTMLElement,
      <ClientRouter />,
      {
        onRecoverableError:
          process.env.NODE_ENV === "development"
            ? (error, errorInfo) => {
                dispatchHydrationError(
                  error,
                  errorInfo.componentStack ?? undefined,
                )
              }
            : undefined,
      },
    )
  })
})()
