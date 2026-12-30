import { monitorEventLoopDelay } from "perf_hooks"
import type { NextFunction } from "express"
import type { ArtsyRequest, ArtsyResponse } from "./artsyExpress"

export interface SsrLoadSheddingOptions {
  enabled?: boolean
  dryRun?: boolean
  maxConcurrentAnon?: number
  maxConcurrentTotal?: number
  maxLagAnonMs?: number
  maxLagTotalMs?: number
  getEventLoopLagMs?: () => number
}

const OVERLOADED_BODY =
  '<!doctype html><html lang="en"><head><title>Busy</title></head>' +
  "<body><h1>Artsy is temporarily busy</h1><p>Please try again in a few seconds.</p></body></html>"

const parsePositiveInt = (value: string | undefined, fallback: number) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : fallback
}

export function createSsrLoadSheddingMiddleware(
  options: SsrLoadSheddingOptions = {},
) {
  const enabled =
    options.enabled ?? process.env.SSR_LOAD_SHEDDING_ENABLED === "true"
  const dryRun =
    options.dryRun ?? process.env.SSR_LOAD_SHEDDING_DRY_RUN === "true"
  const maxConcurrentAnon =
    options.maxConcurrentAnon ??
    parsePositiveInt(process.env.SSR_MAX_CONCURRENT_ANON, 12)
  const maxConcurrentTotal =
    options.maxConcurrentTotal ??
    parsePositiveInt(process.env.SSR_MAX_CONCURRENT_TOTAL, 24)
  const maxLagAnonMs =
    options.maxLagAnonMs ??
    parsePositiveInt(process.env.SSR_MAX_EVENT_LOOP_LAG_ANON_MS, 250)
  const maxLagTotalMs =
    options.maxLagTotalMs ??
    parsePositiveInt(process.env.SSR_MAX_EVENT_LOOP_LAG_TOTAL_MS, 500)

  let inFlight = 0
  let recentP90LagMs = 0

  if (!options.getEventLoopLagMs && (enabled || dryRun)) {
    const histogram = monitorEventLoopDelay({ resolution: 20 })
    histogram.enable()
    setInterval(() => {
      recentP90LagMs = histogram.percentile(90) / 1e6
      histogram.reset()
    }, 1000).unref()
  }

  const getLagMs = options.getEventLoopLagMs ?? (() => recentP90LagMs)

  return function ssrLoadShedding(
    req: ArtsyRequest,
    res: ArtsyResponse,
    next: NextFunction,
  ) {
    if (!enabled && !dryRun) {
      return next()
    }

    // Client already gone: `close` has fired, so a slot taken now would never be released.
    if (res.writableEnded || res.destroyed) {
      return
    }

    const isAuthenticated = Boolean(req.user || res.locals?.sd?.CURRENT_USER)
    const isPriority = req.path === "/" || isAuthenticated
    const maxConcurrent = isPriority ? maxConcurrentTotal : maxConcurrentAnon
    const maxLagMs = isPriority ? maxLagTotalMs : maxLagAnonMs
    const lagMs = getLagMs()

    const getShedReason = () => {
      if (inFlight >= maxConcurrent) {
        return "concurrency"
      }
      if (lagMs >= maxLagMs) {
        return "event_loop_lag"
      }
      return null
    }
    const reason = getShedReason()

    if (reason) {
      if (dryRun) {
        console.warn(
          `[ssrLoadShedding] dry-run would shed (${reason}) path=${req.path} inFlight=${inFlight} lagMs=${Math.round(lagMs)}`,
        )
        return next()
      }

      res
        .status(429)
        .set({
          "Cache-Control": "no-store",
          "Retry-After": "5",
          "X-Force-Load-Shed": reason,
        })
        .type("html")
        .send(OVERLOADED_BODY)
      return
    }

    inFlight++
    let released = false
    const release = () => {
      if (!released) {
        released = true
        inFlight = Math.max(0, inFlight - 1)
      }
    }

    res.once("finish", release)
    res.once("close", release)
    next()
  }
}

export const ssrLoadSheddingMiddleware = createSsrLoadSheddingMiddleware()
