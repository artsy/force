/**
 * @jest-environment node
 */
import {
  afterSocialAuth,
  beforeSocialAuth,
} from "Server/passport/lib/app/lifecycle"
import { requestGravity } from "Server/passport/lib/http"
import passport from "passport"
import {
  AppleOAuthStateStore,
  INSECURE_STATE_COOKIE,
  SECURE_STATE_COOKIE,
} from "../appleStrategy"

jest.mock("Server/passport/lib/http")
jest.mock("Server/passport/lib/options", () => ({
  APP_URL: "https://www.artsy.net",
  ARTSY_ID: "artsy-id",
  ARTSY_SECRET: "artsy-secret",
  ARTSY_URL: "https://api.artsy.test",
  APPLE_CLIENT_ID: "apple-client-id",
  APPLE_KEY_ID: "apple-key-id",
  APPLE_PRIVATE_KEY_BASE64: Buffer.from("unused").toString("base64"),
  APPLE_TEAM_ID: "apple-team-id",
  applePath: "/users/auth/apple",
  appleCallbackPath: "/users/auth/apple/callback",
  loginPagePath: "/login",
  settingsPagePath: "/settings",
}))

const mockRequestGravity = requestGravity as jest.Mock

interface FakeResponse {
  statusCode: number
  headers: Record<string, string>
  redirectedTo?: string
  cookie: jest.Mock
  clearCookie: jest.Mock
  setHeader: (name: string, value: string) => void
  end: () => void
  redirect: (url: string) => void
}

type Handler = (req: any, res: any, next: (err?: any) => void) => void

interface RunParams {
  handler: Handler
  req: Record<string, any>
}

// Resolves once the handler responds or calls next.
const run = ({ handler, req }: RunParams) => {
  return new Promise<{ res: FakeResponse; nextArg?: unknown }>(resolve => {
    const res: FakeResponse = {
      statusCode: 200,
      headers: {},
      cookie: jest.fn(),
      clearCookie: jest.fn(),
      setHeader: (name, value) => {
        res.headers[name.toLowerCase()] = value
      },
      end: () => {
        resolve({ res })
      },
      redirect: url => {
        res.statusCode = 302
        res.redirectedTo = url
        resolve({ res })
      },
    }

    req.res = res
    handler(req, res, nextArg => {
      resolve({ res, nextArg })
    })
  })
}

const buildRequest = (overrides: Record<string, any> = {}) => {
  return {
    method: "GET",
    url: "/users/auth/apple",
    body: {},
    query: {},
    cookies: {},
    headers: {},
    session: {},
    connection: { remoteAddress: "127.0.0.1" },
    get: jest.fn(),
    logIn: jest.fn((_user, _options, callback) => {
      return callback()
    }),
    ...overrides,
  }
}

const startSignIn = async () => {
  const { res } = await run({
    handler: beforeSocialAuth("apple"),
    req: buildRequest(),
  })

  const location = new URL(res.headers.location)
  const [cookieName, cookieValue] = res.cookie.mock.calls[0]

  return {
    res,
    location,
    state: location.searchParams.get("state"),
    cookieName,
    cookieValue,
  }
}

const callback = ({
  body,
  cookies = {},
  user,
}: {
  body: Record<string, string>
  cookies?: Record<string, string>
  user?: Record<string, string>
}) => {
  return run({
    handler: afterSocialAuth("apple"),
    req: buildRequest({
      method: "POST",
      url: "/users/auth/apple/callback",
      body,
      cookies,
      user,
    }),
  })
}

describe("Sign in with Apple state validation", () => {
  let getOAuthAccessToken: jest.Mock

  beforeAll(() => {
    const setupPassport = require("../index")
    setupPassport()
  })

  beforeEach(() => {
    getOAuthAccessToken = jest.fn((_code, _params, done) => {
      return done(
        null,
        "apple-id-token",
        { sub: "apple-uid", email: "collector@example.com" },
        "apple-access-token",
        "apple-refresh-token",
      )
    })

    const strategy = (passport as any)._strategy("apple")
    strategy._oauth2.getOAuthAccessToken = getOAuthAccessToken

    mockRequestGravity.mockReset()
    mockRequestGravity.mockResolvedValue({ body: {}, ok: true })
  })

  it("redirects to Apple with a state that matches a new httpOnly cookie", async () => {
    const { res, location, state, cookieName, cookieValue } =
      await startSignIn()

    expect(res.statusCode).toEqual(302)
    expect(location.origin).toEqual("https://appleid.apple.com")
    expect(state).toMatch(/^[0-9a-f]{64}$/)
    expect(cookieName).toEqual(INSECURE_STATE_COOKIE)
    expect(cookieValue).toEqual(state)
    expect(res.cookie.mock.calls[0][2]).toEqual(
      expect.objectContaining({ httpOnly: true, path: "/" }),
    )
  })

  it("issues a different state for every sign-in attempt", async () => {
    const first = await startSignIn()
    const second = await startSignIn()

    expect(first.state).not.toEqual(second.state)
  })

  describe("when logged out", () => {
    it("rejects a callback without state", async () => {
      const { res } = await callback({
        body: { code: "apple-code" },
        cookies: { [INSECURE_STATE_COOKIE]: "a".repeat(64) },
      })

      expect(res.statusCode).toEqual(403)
      expect(getOAuthAccessToken).not.toHaveBeenCalled()
      expect(mockRequestGravity).not.toHaveBeenCalled()
    })

    it("rejects a callback whose state does not match the cookie", async () => {
      const { cookieValue } = await startSignIn()
      const { state: otherState } = await startSignIn()

      const { res } = await callback({
        body: { code: "apple-code", state: otherState! },
        cookies: { [INSECURE_STATE_COOKIE]: cookieValue },
      })

      expect(res.statusCode).toEqual(403)
      expect(getOAuthAccessToken).not.toHaveBeenCalled()
      expect(mockRequestGravity).not.toHaveBeenCalled()
    })

    it("rejects a callback without the state cookie", async () => {
      const { state } = await startSignIn()

      const { res } = await callback({
        body: { code: "apple-code", state: state! },
      })

      expect(res.statusCode).toEqual(403)
      expect(getOAuthAccessToken).not.toHaveBeenCalled()
      expect(mockRequestGravity).not.toHaveBeenCalled()
    })

    it("proceeds to sign in when the state matches, and clears the cookie", async () => {
      const { state, cookieValue } = await startSignIn()

      const { res } = await callback({
        body: { code: "apple-code", state: state! },
        cookies: { [INSECURE_STATE_COOKIE]: cookieValue },
      })

      expect(res.statusCode).not.toEqual(403)
      expect(getOAuthAccessToken).toHaveBeenCalledWith(
        "apple-code",
        expect.anything(),
        expect.any(Function),
      )
      expect(mockRequestGravity).toHaveBeenCalledWith(
        expect.objectContaining({
          url: "https://api.artsy.test/oauth2/access_token",
        }),
      )
      expect(res.clearCookie).toHaveBeenCalledWith(
        INSECURE_STATE_COOKIE,
        expect.objectContaining({ path: "/" }),
      )
    })
  })

  describe("when logged in (linking an Apple account)", () => {
    const user = { id: "user-id", accessToken: "artsy-access-token" }

    it("rejects a callback without state and does not link", async () => {
      const { res } = await callback({
        body: { code: "apple-code" },
        cookies: { [INSECURE_STATE_COOKIE]: "a".repeat(64) },
        user,
      })

      expect(res.statusCode).toEqual(403)
      expect(getOAuthAccessToken).not.toHaveBeenCalled()
      expect(mockRequestGravity).not.toHaveBeenCalled()
    })

    it("rejects a callback with a state it did not issue and does not link", async () => {
      const { res } = await callback({
        body: { code: "apple-code", state: "a".repeat(64) },
        cookies: { [INSECURE_STATE_COOKIE]: "b".repeat(64) },
        user,
      })

      expect(res.statusCode).toEqual(403)
      expect(getOAuthAccessToken).not.toHaveBeenCalled()
      expect(mockRequestGravity).not.toHaveBeenCalled()
    })

    it("links the Apple account when the state matches", async () => {
      const { state, cookieValue } = await startSignIn()

      const { res } = await callback({
        body: { code: "apple-code", state: state! },
        cookies: { [INSECURE_STATE_COOKIE]: cookieValue },
        user,
      })

      expect(mockRequestGravity).toHaveBeenCalledWith(
        expect.objectContaining({
          url: "https://api.artsy.test/api/v1/me/authentications/apple",
        }),
      )
      expect(res.statusCode).toEqual(302)
      expect(res.redirectedTo).toEqual("/settings")
    })
  })
})

describe("AppleOAuthStateStore", () => {
  const buildStoreRequest = (cookies: Record<string, string> = {}) => {
    return {
      cookies,
      res: { cookie: jest.fn(), clearCookie: jest.fn() },
    } as any
  }

  it("uses a __Host- cookie that survives Apple's cross-site form POST in secure environments", () => {
    const store = new AppleOAuthStateStore({ secure: true })
    const req = buildStoreRequest()
    const done = jest.fn()

    store.store(req, {}, done)

    const [name, value, options] = req.res.cookie.mock.calls[0]
    expect(name).toEqual(SECURE_STATE_COOKIE)
    expect(done).toHaveBeenCalledWith(null, value)
    expect(options).toEqual({
      httpOnly: true,
      maxAge: 10 * 60 * 1000,
      path: "/",
      sameSite: "none",
      secure: true,
    })
  })

  it("accepts the matching state once and clears the cookie", () => {
    const store = new AppleOAuthStateStore({ secure: true })
    const req = buildStoreRequest({ [SECURE_STATE_COOKIE]: "c".repeat(64) })
    const done = jest.fn()

    store.verify(req, "c".repeat(64), {}, done)

    expect(done).toHaveBeenCalledWith(null, true)
    expect(req.res.clearCookie).toHaveBeenCalledWith(SECURE_STATE_COOKIE, {
      httpOnly: true,
      path: "/",
      sameSite: "none",
      secure: true,
    })
  })

  it("ignores the non-prefixed cookie in secure environments", () => {
    const store = new AppleOAuthStateStore({ secure: true })
    const req = buildStoreRequest({ [INSECURE_STATE_COOKIE]: "c".repeat(64) })
    const done = jest.fn()

    store.verify(req, "c".repeat(64), {}, done)

    expect(done).toHaveBeenCalledWith(null, false, expect.any(Object))
  })

  it("rejects a state of a different length", () => {
    const store = new AppleOAuthStateStore({ secure: true })
    const req = buildStoreRequest({ [SECURE_STATE_COOKIE]: "c".repeat(64) })
    const done = jest.fn()

    store.verify(req, "c", {}, done)

    expect(done).toHaveBeenCalledWith(null, false, expect.any(Object))
    expect(req.res.clearCookie).toHaveBeenCalled()
  })
})
