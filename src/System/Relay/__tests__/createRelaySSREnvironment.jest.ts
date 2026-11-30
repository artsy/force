import { hydrateCacheFromSSR } from "System/Relay/createRelaySSREnvironment"
import type { SSRCache } from "react-relay-network-modern-ssr/lib/server"
import { QueryResponseCache } from "relay-runtime"

const retryMiddlewareMock = jest.fn(
  (_options: Record<string, unknown>) => next => req => next(req),
)

jest.mock("react-relay-network-modern/node8", () => {
  const actual = jest.requireActual("react-relay-network-modern/node8")

  return {
    ...actual,
    retryMiddleware: (options: Record<string, unknown>) =>
      retryMiddlewareMock(options),
  }
})

describe("#hydrateCacheFromSSR", () => {
  const relayResponseCache = new QueryResponseCache({
    size: 250,
    ttl: 1000,
  }) as any as { _responses: Map<any, any> }

  it("does not update cache if no ssr data", () => {
    window.__RELAY_HYDRATION_DATA__ = undefined
    hydrateCacheFromSSR(relayResponseCache)
    expect(relayResponseCache._responses.size).toBe(0)
  })

  it("iterates over requests and populates cache", () => {
    const request = [
      [
        '{"queryID":"routes_OrderQuery1","variables":{"orderID":"ffc6a0b6-8a65-43d3-b599-89c756f54af5"}}',
        { id: 0 },
      ],
      [
        '{"queryID":"routes_OrderQuery2","variables":{"orderID":"ffc6a0b6-8a65-43d3-b599-89c756f54af5"}}',
        { id: 1 },
      ],
    ]
    window.__RELAY_HYDRATION_DATA__ = request as unknown as SSRCache
    hydrateCacheFromSSR(relayResponseCache)
    expect(relayResponseCache._responses.size).toBe(2)
    expect(relayResponseCache._responses.get(request[0][0]).payload.id).toBe(0)
    expect(relayResponseCache._responses.get(request[1][0]).payload.id).toBe(1)
  })
})

describe("#createRelaySSREnvironment", () => {
  const originalNodeEnv = process.env.NODE_ENV

  beforeEach(() => {
    retryMiddlewareMock.mockClear()
    jest.resetModules()
  })

  afterEach(() => {
    process.env.NODE_ENV = originalNodeEnv
  })

  it("skips retryMiddleware in the test environment", () => {
    const {
      createRelaySSREnvironment,
    } = require("System/Relay/createRelaySSREnvironment")

    createRelaySSREnvironment()

    expect(retryMiddlewareMock).not.toHaveBeenCalled()
  })

  it("configures retryMiddleware with the client retry policy", () => {
    process.env.NODE_ENV = "production"

    const {
      createRelaySSREnvironment,
    } = require("System/Relay/createRelaySSREnvironment")

    createRelaySSREnvironment()

    expect(retryMiddlewareMock).toHaveBeenCalledTimes(1)

    const options = retryMiddlewareMock.mock.calls[0][0]

    expect(options).toMatchObject({
      fetchTimeout: 15000,
      retryDelays: [500, 1500],
      statusCodes: [502, 503, 504],
    })
    expect(typeof options.beforeRetry).toBe("function")
  })
})

describe("#createRelaySSREnvironment User-Agent header", () => {
  const originalFetch = global.fetch
  const browserUserAgent =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Mobile/15E148 Safari/604.1"

  const sentUserAgent = async (config: { userAgent?: string } = {}) => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      json: async () => ({ data: {} }),
      text: async () => JSON.stringify({ data: {} }),
    })
    global.fetch = fetchMock as unknown as typeof fetch

    const {
      createRelaySSREnvironment,
    } = require("System/Relay/createRelaySSREnvironment")
    const environment = createRelaySSREnvironment(config)

    await new Promise<void>(resolve => {
      environment
        .getNetwork()
        .execute(
          {
            id: null,
            text: "query UserAgentTestQuery { me { id } }",
            name: "UserAgentTestQuery",
            operationKind: "query",
            metadata: {},
            params: {},
          } as any,
          {},
          {},
        )
        .subscribe({ complete: resolve, error: resolve })
    })

    return fetchMock.mock.calls[0][1].headers["User-Agent"]
  }

  beforeEach(() => {
    jest.resetModules()
  })

  afterEach(() => {
    global.fetch = originalFetch
    jest.restoreAllMocks()
  })

  it("appends the label to the real browser User-Agent instead of replacing it", async () => {
    jest
      .spyOn(window.navigator, "userAgent", "get")
      .mockReturnValue(browserUserAgent)

    expect(await sentUserAgent()).toBe(
      `${browserUserAgent}; Reaction/Migration`,
    )
  })

  it("prefers an explicitly passed userAgent (server-forwarded)", async () => {
    expect(await sentUserAgent({ userAgent: "Forwarded/1.0" })).toBe(
      "Forwarded/1.0; Reaction/Migration",
    )
  })

  it("falls back to the bare label when no User-Agent is available", async () => {
    jest.spyOn(window.navigator, "userAgent", "get").mockReturnValue("")

    expect(await sentUserAgent()).toBe("Reaction/Migration")
  })
})
