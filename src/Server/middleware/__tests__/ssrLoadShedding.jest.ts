/**
 * @jest-environment node
 */
import { EventEmitter, once } from "events"
import http from "http"
import type { AddressInfo } from "net"
import express from "express"
import { createSsrLoadSheddingMiddleware } from "Server/middleware/ssrLoadShedding"

const createMockRes = (currentUser?: Record<string, unknown>) => {
  const emitter = new EventEmitter()
  const res: any = Object.assign(emitter, {
    locals: { sd: currentUser ? { CURRENT_USER: currentUser } : {} },
    status: jest.fn().mockReturnThis(),
    set: jest.fn().mockReturnThis(),
    type: jest.fn().mockReturnThis(),
    send: jest.fn().mockReturnThis(),
  })
  return res
}

describe("ssrLoadSheddingMiddleware", () => {
  it("passes through when disabled", () => {
    const middleware = createSsrLoadSheddingMiddleware({
      enabled: false,
      dryRun: false,
      maxConcurrentAnon: 0,
      getEventLoopLagMs: () => 10_000,
    })
    const next = jest.fn()
    const res = createMockRes()

    middleware({ path: "/artist/test" } as any, res, next)

    expect(next).toHaveBeenCalledTimes(1)
    expect(res.status).not.toHaveBeenCalled()
  })

  it("sheds excess anonymous requests with 429 and releases slots on finish and close", () => {
    const middleware = createSsrLoadSheddingMiddleware({
      enabled: true,
      maxConcurrentAnon: 2,
      maxConcurrentTotal: 4,
      getEventLoopLagMs: () => 0,
    })

    const res1 = createMockRes()
    const res2 = createMockRes()
    const res3 = createMockRes()
    const next1 = jest.fn()
    const next2 = jest.fn()
    const next3 = jest.fn()

    middleware({ path: "/artist/a" } as any, res1, next1)
    middleware({ path: "/artwork/b" } as any, res2, next2)
    middleware({ path: "/artist/c" } as any, res3, next3)

    expect(next1).toHaveBeenCalledTimes(1)
    expect(next2).toHaveBeenCalledTimes(1)
    expect(next3).not.toHaveBeenCalled()
    expect(res3.status).toHaveBeenCalledWith(429)
    expect(res3.set).toHaveBeenCalledWith({
      "Cache-Control": "no-store",
      "Retry-After": "5",
      "X-Force-Load-Shed": "concurrency",
    })

    // Releasing via close (e.g. client disconnect) frees a slot once
    res1.emit("close")
    res1.emit("finish")

    const res4 = createMockRes()
    const next4 = jest.fn()
    middleware({ path: "/artist/d" } as any, res4, next4)
    expect(next4).toHaveBeenCalledTimes(1)

    const res5 = createMockRes()
    const next5 = jest.fn()
    middleware({ path: "/artist/e" } as any, res5, next5)
    expect(next5).not.toHaveBeenCalled()
    expect(res5.status).toHaveBeenCalledWith(429)
  })

  it("does not leak a slot when the client disconnects before the middleware runs", async () => {
    const app = express()
    const handler = jest.fn((_req, res) => res.send("ok"))
    let clientRequest: http.ClientRequest | undefined

    app.get(
      "*",
      async (_req, res, next) => {
        if (clientRequest) {
          const closed = once(res, "close")
          clientRequest.destroy()
          clientRequest = undefined
          await closed
        }
        next()
      },
      createSsrLoadSheddingMiddleware({
        enabled: true,
        maxConcurrentAnon: 1,
        getEventLoopLagMs: () => 0,
      }) as any,
      handler,
    )

    const server = app.listen(0)
    await once(server, "listening")
    const url = `http://localhost:${(server.address() as AddressInfo).port}/artist/a`

    try {
      clientRequest = http.get(url, { agent: false })
      await once(clientRequest, "error")

      const [response] = await once(http.get(url, { agent: false }), "response")
      response.resume()

      expect(response.statusCode).toBe(200)
      expect(handler).toHaveBeenCalledTimes(1)
    } finally {
      server.close()
    }
  })

  it("reserves headroom for authenticated users and the homepage", () => {
    const middleware = createSsrLoadSheddingMiddleware({
      enabled: true,
      maxConcurrentAnon: 1,
      maxConcurrentTotal: 3,
      getEventLoopLagMs: () => 0,
    })

    const nextAnon1 = jest.fn()
    const nextAnon2 = jest.fn()
    const nextAuth = jest.fn()
    const nextHome = jest.fn()
    const nextOverTotal = jest.fn()

    const resAnon2 = createMockRes()
    const resOverTotal = createMockRes()

    middleware({ path: "/artist/a" } as any, createMockRes(), nextAnon1)
    middleware({ path: "/artist/b" } as any, resAnon2, nextAnon2)
    middleware(
      { path: "/artist/c", user: { id: "u1" } } as any,
      createMockRes(),
      nextAuth,
    )
    middleware({ path: "/" } as any, createMockRes(), nextHome)
    middleware(
      { path: "/artist/d", user: { id: "u2" } } as any,
      resOverTotal,
      nextOverTotal,
    )

    expect(nextAnon1).toHaveBeenCalledTimes(1)
    expect(nextAnon2).not.toHaveBeenCalled()
    expect(resAnon2.status).toHaveBeenCalledWith(429)
    expect(nextAuth).toHaveBeenCalledTimes(1)
    expect(nextHome).toHaveBeenCalledTimes(1)
    expect(nextOverTotal).not.toHaveBeenCalled()
    expect(resOverTotal.status).toHaveBeenCalledWith(429)
  })

  it("sheds when event-loop lag exceeds threshold", () => {
    let lagMs = 300
    const middleware = createSsrLoadSheddingMiddleware({
      enabled: true,
      maxConcurrentAnon: 10,
      maxConcurrentTotal: 20,
      maxLagAnonMs: 250,
      maxLagTotalMs: 500,
      getEventLoopLagMs: () => lagMs,
    })

    const resAnon = createMockRes()
    const nextAnon = jest.fn()
    middleware({ path: "/artwork/x" } as any, resAnon, nextAnon)
    expect(nextAnon).not.toHaveBeenCalled()
    expect(resAnon.set).toHaveBeenCalledWith(
      expect.objectContaining({ "X-Force-Load-Shed": "event_loop_lag" }),
    )

    const nextAuth = jest.fn()
    middleware(
      { path: "/artwork/x", user: { id: "u1" } } as any,
      createMockRes(),
      nextAuth,
    )
    expect(nextAuth).toHaveBeenCalledTimes(1)

    lagMs = 550
    const resAuthOver = createMockRes()
    const nextAuthOver = jest.fn()
    middleware(
      { path: "/artwork/x", user: { id: "u1" } } as any,
      resAuthOver,
      nextAuthOver,
    )
    expect(nextAuthOver).not.toHaveBeenCalled()
    expect(resAuthOver.status).toHaveBeenCalledWith(429)
  })

  it("logs without shedding in dry-run mode, even when enabled", () => {
    const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {})
    const middleware = createSsrLoadSheddingMiddleware({
      enabled: true,
      dryRun: true,
      maxConcurrentAnon: 1,
      getEventLoopLagMs: () => 0,
    })

    const next1 = jest.fn()
    const next2 = jest.fn()
    const res2 = createMockRes()

    middleware({ path: "/artist/a" } as any, createMockRes(), next1)
    middleware({ path: "/artist/b" } as any, res2, next2)

    expect(next1).toHaveBeenCalledTimes(1)
    expect(next2).toHaveBeenCalledTimes(1)
    expect(res2.status).not.toHaveBeenCalled()
    expect(warnSpy).toHaveBeenCalledWith(
      expect.stringContaining("[ssrLoadShedding] dry-run would shed"),
    )

    warnSpy.mockRestore()
  })
})
