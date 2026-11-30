// Force runs Node with --no-experimental-fetch in production, so keep the fetch polyfill explicit
import "isomorphic-fetch"
import { getMetaphysicsEndpoint } from "System/Relay/getMetaphysicsEndpoint"
import { createMetaphysicsSubscribe } from "System/Relay/metaphysicsSubscribe"
import {
  hasNoCacheParamPresent,
  hasPersonalizedArguments,
  isRequestCacheable,
} from "System/Relay/isRequestCacheable"
import { cacheHeaderMiddleware } from "System/Relay/middleware/cacheHeaderMiddleware"
import { cacheLoggerMiddleware } from "System/Relay/middleware/cacheLoggerMiddleware"
import { getENV } from "Utils/getENV"
import { getTimeZone } from "Utils/getTimeZone"
import createLogger from "Utils/logger"
import { isEmpty, omit } from "lodash"
import type { Environment as IEnvironment } from "react-relay"
import type RelayClientSSR from "react-relay-network-modern-ssr/lib/client"
import type RelayServerSSR from "react-relay-network-modern-ssr/lib/server"
import type { SSRCache } from "react-relay-network-modern-ssr/lib/server"
import {
  RelayNetworkLayer,
  cacheMiddleware,
  errorMiddleware,
  loggerMiddleware,
  retryMiddleware,
  urlMiddleware,
  type RelayNetworkLayerOpts,
} from "react-relay-network-modern/node8"
import { Environment, type INetwork, RecordSource, Store } from "relay-runtime"
import { metaphysicsErrorHandlerMiddleware } from "./middleware/metaphysicsErrorHandlerMiddleware"
import { metaphysicsExtensionsLoggerMiddleware } from "./middleware/metaphysicsExtensionsLoggerMiddleware"
import { principalFieldErrorHandlerMiddleware } from "./middleware/principalFieldErrorHandlerMiddleware"

const logger = createLogger("System/Relay/createRelaySSREnvironment")

const isServer = typeof window === "undefined"
const isDevelopment = getENV("NODE_ENV") === "development"
const isTest = process.env.NODE_ENV === "test"

// Only log on the client during development
const loggingEnabled = !isServer && isDevelopment

const USER_AGENT = "Reaction/Migration"

interface Config {
  cache?: SSRCache
  checkStatus?: boolean
  metaphysicsEndpoint?: string
  relayNetwork?: INetwork
  url?: string
  user?: User | null
  userAgent?: string
}

export interface RelaySSREnvironment extends Environment {
  relaySSRMiddleware: RelayClientSSR | RelayServerSSR
  toggleFetching?: (isFetching) => void
}

export function createRelaySSREnvironment(config: Config = {}) {
  const {
    cache = [],
    checkStatus,
    metaphysicsEndpoint = getMetaphysicsEndpoint(),
    relayNetwork,
    url,
    user,
    userAgent,
  } = config

  /**
   * Load client/server SSR middleware.
   * Note: On the client, the server module is aliased to a stub (see rsbuild.config.ts)
   * to avoid bundling the heavy `graphql` dependency (~1MB).
   */
  const relaySSRMiddleware = isServer
    ? new (require("react-relay-network-modern-ssr/node8/server").default)()
    : new (require("react-relay-network-modern-ssr/node8/client").default)(
        cache,
      )

  relaySSRMiddleware.debug = false

  // Safari and Firefox replace the browser's User-Agent with this header, so in
  // the browser append to the real one instead of overwriting it.
  const realUserAgent =
    userAgent ?? (!isServer ? globalThis.navigator?.userAgent : undefined)

  const headers = {
    "Content-Type": "application/json",
    /**
     * Chrome still doesn’t support setting the `User-Agent` header, but as this
     * isn’t critical information either we’re not going to work around it by
     * adding e.g. a `X-User-Agent` header, for now.
     *
     * See https://bugs.chromium.org/p/chromium/issues/detail?id=571722
     */
    "User-Agent": realUserAgent
      ? `${realUserAgent}; ${USER_AGENT}`
      : USER_AGENT,
    "x-original-session-id": getENV("SESSION_ID"),
    "x-xapp-token": getENV("ARTSY_XAPP_TOKEN"),
  }

  let timeZone
  try {
    timeZone = getTimeZone()
    headers["X-TIMEZONE"] = timeZone
  } catch (error) {
    logger.warn("Browser does not support i18n API, not setting TZ header.")
  }

  const middlewares = [
    urlMiddleware({
      url: metaphysicsEndpoint,
      headers: req => {
        // Determine if the request is cacheable based on the opt-in `@cacheable` directive.
        // If it is, we don't want to send the user's access token even if they are logged in.
        const isCacheable =
          isRequestCacheable(req) &&
          !hasNoCacheParamPresent(url) &&
          !hasPersonalizedArguments(req.variables)

        // Add authenticated headers only if the request is NOT cacheable,
        // and there's a user, otherwise fallback to standard headers.
        const authenticatedHeaders =
          !!user && !isCacheable
            ? {
                ...headers,
                "X-USER-ID": user && (user.id as string),
                "X-ACCESS-TOKEN": user && (user.accessToken as string),
              }
            : headers

        return authenticatedHeaders
      },
      method: "POST",
    }),
    relaySSRMiddleware.getMiddleware(),
    cacheMiddleware({
      size: Number(getENV("GRAPHQL_CACHE_SIZE")) ?? 2000, // max 2000 requests
      ttl: Number(getENV("GRAPHQL_CACHE_TTL")) ?? 3600000, // 1 hour
      clearOnMutation: true,
      onInit: queryResponseCache => {
        if (!isServer) {
          hydrateCacheFromSSR(queryResponseCache)
        }
      },
    }),
    principalFieldErrorHandlerMiddleware(),
    metaphysicsErrorHandlerMiddleware({ checkStatus }),
    cacheHeaderMiddleware({ url, user }),
    cacheLoggerMiddleware(),
    loggingEnabled && loggerMiddleware(),
    loggingEnabled && metaphysicsExtensionsLoggerMiddleware(),
    loggingEnabled && errorMiddleware({ disableServerMiddlewareTip: true }),
    // Keep retries closest to fetch so cache/SSR/error middlewares only see the final response.
    // SSR gets a tighter budget because it shares the request timeout with route matching and rendering.
    // Skipped in tests: delayed retries keep failing requests pending long enough
    // to outlast `waitFor`, and tests never want real network retries anyway.
    !isTest &&
      retryMiddleware({
        fetchTimeout: isServer ? 8000 : 15000,
        retryDelays: isServer ? [500] : [500, 1500],
        statusCodes: [502, 503, 504],
        beforeRetry: ({ attempt, delay, lastError, req }) => {
          const operationName =
            "operation" in req ? req.operation.name : "batched request"

          logger.warn(
            `Relay retry attempt=${attempt} delay=${delay}ms op=${operationName} reason=${lastError?.message ?? "status"}`,
          )
        },
      }),
  ]

  // TODO: The `noThrow` option is used since we do our own error handling,
  // and don't want the default behavior of throwing when `result.errors` exists.
  // https://github.com/relay-tools/react-relay-network-modern#advanced-options-2nd-argument-after-middlewares
  // This is still 'experimental' and might be removed.
  const network =
    relayNetwork ||
    new RelayNetworkLayer(middlewares, {
      noThrow: true,
      // network-modern's subscription types predate Relay 18's GraphQLResponse union.
      subscribeFn: createMetaphysicsSubscribe({
        url: metaphysicsEndpoint,
        // graphql-sse sets its own content-type; a second one would be merged into an invalid value.
        headers: {
          ...omit(headers, "Content-Type"),
          ...(user
            ? { "X-USER-ID": user.id, "X-ACCESS-TOKEN": user.accessToken }
            : {}),
        },
      }) as unknown as RelayNetworkLayerOpts["subscribeFn"],
    })

  const source = new RecordSource()
  const store = new Store(source)

  const environment = new Environment({
    network,
    store,
  }) as RelaySSREnvironment

  environment.relaySSRMiddleware = relaySSRMiddleware

  return environment as IEnvironment & {
    relaySSRMiddleware: RelayClientSSR | RelayServerSSR
  }
}

/**
 * During the client-side rehydration phase take SSR cache and add to Relay's
 * QueryResponseCache, which is used inside of cacheMiddleware.
 *
 * @param cache RelayQueryResponseCache
 */
export function hydrateCacheFromSSR(queryResponseCache) {
  const ssrData = window.__RELAY_HYDRATION_DATA__ ?? []

  if (!isEmpty(ssrData)) {
    try {
      ssrData.forEach(request => {
        const [key, json] = request
        const { queryID, variables } = JSON.parse(key)
        queryResponseCache.set(queryID, variables, json) // See: https://facebook.github.io/relay/docs/en/network-layer.html#caching
      })
    } catch (error) {
      logger.error(error)
    }
  }
}
