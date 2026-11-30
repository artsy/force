import { randomBytes, timingSafeEqual } from "crypto"
import type { Request, Response } from "express"
import AppleStrategy from "passport-apple"
import { NODE_ENV, SESSION_LOCAL_INSECURE } from "Server/config"

// Long enough for a person to finish the Apple sign-in screens.
const STATE_MAX_AGE_MS = 10 * 60 * 1000

// `__Host-` cookies must be Secure, have Path=/ and no Domain, so a sibling
// subdomain cannot set or overwrite them.
export const SECURE_STATE_COOKIE = "__Host-apple-oauth-state"
export const INSECURE_STATE_COOKIE = "apple-oauth-state"

const isSecureEnvironment = () => {
  return (
    (NODE_ENV === "production" || NODE_ENV === "staging") &&
    SESSION_LOCAL_INSECURE !== true
  )
}

type StoreCallback = (err: Error | null, state?: string) => void
type VerifyCallback = (
  err: Error | null,
  ok: boolean,
  info?: { message: string },
) => void

/**
 * passport-oauth2 state store for Sign in with Apple.
 *
 * Apple returns to the callback with a cross-site form POST
 * (`response_mode=form_post`), so state kept in the session cookie (which has
 * no SameSite attribute) is not reliably sent back. Instead, the state lives
 * in its own short-lived, httpOnly cookie that is SameSite=None in secure
 * environments, is compared in constant time and is cleared on the callback,
 * whatever the outcome.
 */
export class AppleOAuthStateStore {
  private secure: boolean

  constructor({ secure = isSecureEnvironment() }: { secure?: boolean } = {}) {
    this.secure = secure
  }

  get cookieName() {
    return this.secure ? SECURE_STATE_COOKIE : INSECURE_STATE_COOKIE
  }

  get cookieOptions() {
    return this.secure
      ? {
          httpOnly: true,
          path: "/",
          sameSite: "none" as const,
          secure: true,
        }
      : { httpOnly: true, path: "/" }
  }

  // passport-oauth2 picks the call signature by arity, so keep 3 arguments.
  store(req: Request, _meta: unknown, callback: StoreCallback) {
    const res = req.res as Response
    const state = randomBytes(32).toString("hex")

    res.cookie(this.cookieName, state, {
      ...this.cookieOptions,
      maxAge: STATE_MAX_AGE_MS,
    })

    callback(null, state)
  }

  // passport-oauth2 picks the call signature by arity, so keep 4 arguments.
  verify(
    req: Request,
    providedState: unknown,
    _meta: unknown,
    callback: VerifyCallback,
  ) {
    const res = req.res as Response
    const expectedState = req.cookies?.[this.cookieName]

    res.clearCookie(this.cookieName, this.cookieOptions)

    if (typeof expectedState !== "string" || expectedState.length === 0) {
      return callback(null, false, {
        message: "Unable to verify authorization request state.",
      })
    }

    if (
      typeof providedState !== "string" ||
      !constantTimeEqual({ expected: expectedState, provided: providedState })
    ) {
      return callback(null, false, {
        message: "Invalid authorization request state.",
      })
    }

    return callback(null, true)
  }
}

interface ConstantTimeEqualParams {
  expected: string
  provided: string
}

const constantTimeEqual = ({ expected, provided }: ConstantTimeEqualParams) => {
  const expectedBuffer = Buffer.from(expected)
  const providedBuffer = Buffer.from(provided)

  if (expectedBuffer.length !== providedBuffer.length) {
    return false
  }

  return timingSafeEqual(expectedBuffer, providedBuffer)
}

// passport-apple ships no types.
type AppleStrategyConstructor = new (
  options: Record<string, unknown>,
  verify: (...args: any[]) => unknown,
) => any

/**
 * The artsy/passport-apple fork generates its own random `state` in
 * `authorizationParams` and writes it onto the per-route options object.
 * passport-oauth2 treats a string `options.state` as caller-managed and skips
 * the state store, so that value is never checked on the callback. Run the
 * fork's parameters against a copy and drop its `state`, so the configured
 * store issues and checks the state instead.
 */
export class AppleStrategyWithStateStore extends (AppleStrategy as AppleStrategyConstructor) {
  authorizationParams(options: Record<string, unknown>) {
    const params = super.authorizationParams({ ...options })
    delete params.state
    return params
  }
}
