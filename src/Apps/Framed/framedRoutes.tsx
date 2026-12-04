import loadable from "@loadable/component"
import type { RouteProps } from "System/Router/Route"

const FramedApp = loadable(
  () => import(/* webpackChunkName: "framedBundle" */ "./FramedApp"),
  {
    resolveComponent: component => component.FramedApp,
  }
)

export const framedRoutes: RouteProps[] = [
  {
    path: "/framed/2026",
    getComponent: () => FramedApp,
    onPreloadJS: () => {
      FramedApp.preload()
    },
  },
]
