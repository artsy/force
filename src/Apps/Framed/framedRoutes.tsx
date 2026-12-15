import loadable from "@loadable/component"
import { getFramedLoginUrl } from "Apps/Framed/Utils/getFramedLoginUrl"
import { FRAMED_PATHS } from "Apps/Framed/Utils/framedConstants"
import type { RouteProps } from "System/Router/Route"
import type { framedRoutes_FramedQuery$data } from "__generated__/framedRoutes_FramedQuery.graphql"
import { HttpError, RedirectException } from "found"
import { graphql } from "react-relay"

const FramedApp = loadable(
  () => import(/* webpackChunkName: "framedBundle" */ "./FramedApp"),
  {
    resolveComponent: component => component.FramedApp,
  }
)

const FRAMED_QUERY = graphql`
  query framedRoutes_FramedQuery {
    me {
      framed(year: 2026) {
        ...FramedApp_framed
      }
    }
  }
`

/** The scrolling page and the story slides read the same data */
const createFramedRoute = ({
  path,
  isStoriesView,
}: {
  path: string
  isStoriesView: boolean
}): RouteProps => {
  return {
    path,
    getComponent: () => FramedApp,
    onServerSideRender: ({ req, res }) => {
      if (!res.locals.sd.CURRENT_USER) {
        const search = req.originalUrl.split("?")[1] ?? ""
        res.redirect(getFramedLoginUrl({ path, search }))
      }
    },
    onPreloadJS: () => {
      FramedApp.preload()
    },
    query: FRAMED_QUERY,
    render: ({ Component, props, match }) => {
      if (!match.context.user) {
        throw new RedirectException(
          getFramedLoginUrl({ path, search: match.location.search }),
        )
      }

      if (!(Component && props)) return undefined

      // Only users in that year's export have a page
      const { me } = props as unknown as framedRoutes_FramedQuery$data
      const framed = me?.framed
      if (!framed) {
        throw new HttpError(404)
      }

      return <Component framed={framed} isStoriesView={isStoriesView} />
    },
  }
}

export const framedRoutes: RouteProps[] = [
  createFramedRoute({ path: FRAMED_PATHS.page, isStoriesView: false }),
  createFramedRoute({ path: FRAMED_PATHS.stories, isStoriesView: true }),
]
