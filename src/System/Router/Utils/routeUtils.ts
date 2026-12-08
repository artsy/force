import type { RouteProps } from "System/Router/Route"
import { compact, uniq } from "lodash"
import { type MatchResult, match } from "path-to-regexp"

type AppRoutesGetter = () => RouteProps[]

let appRoutesGetter: AppRoutesGetter = () => {
  return []
}

/**
 * The route table imports every app, so importing it from here would put every
 * app in the import graph of anything that uses this file (and every Jest test
 * that does). Entry points register it once at start-up instead.
 */
export function registerAppRoutes(getter: AppRoutesGetter): void {
  appRoutesGetter = getter
}

export function getRoutes(): {
  routes: RouteProps[]
  routePaths: string[]
  flatRoutes: RouteProps[]
} {
  const routes = appRoutesGetter()

  // Store all routes, including `children` routes, in a flat array. Useful for
  // lookup and other forms of introspection.
  const flatRoutes: RouteProps[] = []

  const filterRoutes = (acc, route: RouteProps, basePath = "") => {
    const path = compact([basePath, route.path]).join("/")

    const INVALID_PATHS = ["/", "*"]

    const isInvalid = INVALID_PATHS.some(
      invalidPath => route.path === invalidPath,
    )

    if (!isInvalid) {
      acc.push(path)
      flatRoutes.push({
        ...route,
        path: path,
      })
    }

    if (route.children) {
      return route.children.map(childRoute =>
        filterRoutes(acc, childRoute, path),
      )
    }
  }

  const routePaths = routes.reduce((acc, route) => {
    filterRoutes(acc, route)
    return uniq(acc)
  }, [])

  return {
    routes,
    routePaths,
    flatRoutes,
  }
}

export const findCurrentRoute = (match): RouteProps => {
  if (!match) {
    return {}
  }

  const { route: baseRoute, routes, routeIndices } = match

  if (!routeIndices || routeIndices.length === 0) {
    return baseRoute
  }
  const remainingRouteIndicies = [...routeIndices]
  let route = routes[remainingRouteIndicies.shift()]

  while (remainingRouteIndicies.length > 0) {
    route = route.children[remainingRouteIndicies.shift()]
  }

  if (!route) {
    route = baseRoute
  }

  return route
}

interface FindRoutesByPathProps {
  path: string
}

export function findRoutesByPath({ path }: FindRoutesByPathProps): Array<{
  route: RouteProps
  match: MatchResult<any>
}> {
  const { flatRoutes = [] } = getRoutes()

  const foundRoutes = flatRoutes.reduce((acc, route) => {
    const url = path.split("?")[0]

    const matcher = match(route.path as string, { decode: decodeURIComponent })
    const matched = matcher(url)

    if (!matched) {
      return acc
    }

    return [
      ...acc,
      {
        route,
        match: matched,
      },
    ]
  }, [])

  return foundRoutes
}
