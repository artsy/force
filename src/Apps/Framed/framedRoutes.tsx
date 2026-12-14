import loadable from "@loadable/component"
import { FRAMED_STORIES_FLAG } from "Apps/Framed/Utils/framedConstants"
import type { RouteProps } from "System/Router/Route"
import type { framedRoutes_FramedQuery$data } from "__generated__/framedRoutes_FramedQuery.graphql"
import { HttpError, RedirectException } from "found"
import { graphql } from "react-relay"

const PATH = "/framed/2026"
const LOGIN_URL = `/login?redirectTo=${PATH}`

const FramedApp = loadable(
  () => import(/* webpackChunkName: "framedBundle" */ "./FramedApp"),
  {
    resolveComponent: component => component.FramedApp,
  }
)

export const framedRoutes: RouteProps[] = [
  {
    path: PATH,
    getComponent: () => FramedApp,
    onServerSideRender: ({ res }) => {
      if (!res.locals.sd.CURRENT_USER) {
        res.redirect(LOGIN_URL)
      }
    },
    onPreloadJS: () => {
      FramedApp.preload()
    },
    query: graphql`
      query framedRoutes_FramedQuery {
        me {
          framed(year: 2026) {
            ...FramedApp_framed
          }
        }
      }
    `,
    render: ({ Component, props, match }) => {
      if (!match.context.user) {
        throw new RedirectException(LOGIN_URL)
      }

      if (!(Component && props)) return undefined

      // Only users in that year's export have a page
      const { me } = props as unknown as framedRoutes_FramedQuery$data
      const framed = me?.framed
      if (!framed) {
        throw new HttpError(404)
      }

      const isStoriesView =
        !!match.context.featureFlags?.isEnabled(FRAMED_STORIES_FLAG) &&
        match.location.query.view !== "page"

      return <Component framed={framed} isStoriesView={isStoriesView} />
    },
  },
]
