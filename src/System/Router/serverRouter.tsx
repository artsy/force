import * as Sentry from "@sentry/node"
import type {
  ArtsyRequest,
  ArtsyResponse,
} from "Server/middleware/artsyExpress"
import { Boot } from "System/Boot"
import type { SystemContextProps } from "System/Contexts/SystemContext"
import { createRelaySSREnvironment } from "System/Relay/createRelaySSREnvironment"
import { renderStates } from "System/Router/RenderStates"
import type { RouteProps } from "System/Router/Route"
import { collectAssets } from "System/Router/Utils/collectAssets"
import { executeRouteHooks } from "System/Router/Utils/executeRouteHooks"
import { matchingMediaQueriesForUserAgent } from "System/Router/Utils/matchingMediaQueriesForUserAgent"
import { queryStringParsing } from "System/Router/Utils/queryStringParsing"
import { getServerAppContext } from "System/Router/Utils/serverAppContext"
import type { RouterConfig } from "System/Router/clientRouter"
import { type MatchingMediaQueries, createMediaStyle } from "Utils/Responsive"
import { getUser } from "Utils/user"
import type { NextFunction } from "express"
import { createQueryMiddleware } from "farce"
import { createRender } from "found"
import { Resolver } from "found-relay"
import {
  type FarceElementResult,
  type FarceRedirectResult,
  getFarceResult,
} from "found/server"
import qs from "qs"
import type React from "react"

export interface ServerAppResults {
  html?: string
  redirect?: {
    url: string
  }
  status?: number
  extractScriptTags?: () => string
  headTags?: any[]
  styleTags?: string
}

export interface ServerRouterConfig extends RouterConfig {
  req: ArtsyRequest
  res: ArtsyResponse
  next: NextFunction
  routes: RouteProps[]
  context?: Partial<SystemContextProps>
}

export const setupServerRouter = async ({
  req,
  res,
  next,
  routes,
  context,
  ...config
}: ServerRouterConfig): Promise<ServerAppResults> => {
  await executeRouteHooks(req, res, next)

  const matchContext = getServerAppContext(req, res, context)

  const userAgent = req.header("User-Agent") ?? ""

  const user = getUser(matchContext.user)

  const relayEnvironment = createRelaySSREnvironment({
    user,
    userAgent,
    url: req.url,
  })

  const historyMiddlewares = [
    createQueryMiddleware({
      parse: queryStringParsing,
      stringify: qs.stringify,
    }),
  ]

  const resolver = new Resolver(relayEnvironment)

  const render = createRender(renderStates)

  const routeConfig = routes

  const farceResult = (await getFarceResult({
    url: req.url,
    historyMiddlewares,
    routeConfig,
    resolver,
    matchContext,
    render,
  })) as FarceElementResult | FarceRedirectResult

  const redirectResult = farceResult as FarceRedirectResult
  const elementResult = farceResult as FarceElementResult
  const redirect = redirectResult?.redirect

  if (isRedirect(farceResult)) {
    return farceResult
  }

  const headTags = [
    <style key="fresnel" type="text/css">
      {createMediaStyle()}
    </style>,
  ]

  const matchingMediaQueries = matchingMediaQueriesForUserAgent(userAgent)

  const makeServerRouter = (
    element: React.ReactNode,
  ): React.FC<React.PropsWithChildren<unknown>> => {
    return () => {
      return (
        <Boot
          context={matchContext}
          headTags={headTags}
          relayEnvironment={relayEnvironment}
          routes={routes}
          user={user}
          onlyMatchMediaQueries={matchingMediaQueries as MatchingMediaQueries}
        >
          {element}
        </Boot>
      )
    }
  }

  const ServerRouter = makeServerRouter(elementResult.element)
  const status = elementResult.status

  // Timed out or client gone: skip renderToString nobody will receive.
  if (res.writableEnded || res.destroyed) {
    return {}
  }

  const assetsResult = await collectAssets({
    ServerRouter,
    relayEnvironment,
    req,
  })

  const { html, stream, extractScriptTags, styleTags } = assetsResult

  // Sentry names transactions according to their Express route.
  // Overwrite this with the matched React route.
  const pathname = farceResult.element.props?.renderArgs?.location?.pathname
  const params = farceResult.element.props?.renderArgs?.params
  const transactionName =
    pathname && params ? nameSentryTransaction(pathname, params) : undefined
  if (transactionName) {
    Sentry.getCurrentScope().setTransactionName(transactionName)
  }

  const result = {
    headTags,
    html,
    redirect,
    extractScriptTags,
    status,
    stream,
    styleTags,
  }

  if (__TEST_INTERNAL_SERVER_APP__) {
    Object.defineProperty(result, __TEST_INTERNAL_SERVER_APP__, {
      value: ServerRouter,
    })
  }

  return result
}

const isRedirect = (
  farceResult: FarceElementResult | FarceRedirectResult,
): farceResult is FarceRedirectResult => {
  return "redirect" in farceResult
}

export const __TEST_INTERNAL_SERVER_APP__ =
  typeof jest !== "undefined" ? Symbol() : null

const nameSentryTransaction = <T extends Record<string, string>>(
  path: string,
  params: T,
): string | undefined => {
  try {
    return Object.entries(params).reduce((result, [key, value]) => {
      if (!value) return result
      const regex = new RegExp(value, "g")
      return result.replace(regex, `:${key}`)
    }, path)
  } catch (error) {
    console.error(error)
    return undefined
  }
}
