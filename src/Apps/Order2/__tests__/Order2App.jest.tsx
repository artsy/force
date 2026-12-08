import { render } from "@testing-library/react"
import { useRouter } from "System/Hooks/useRouter"
import { findCurrentRoute } from "System/Router/Utils/routeUtils"
import { getENV } from "Utils/getENV"
import { Order2App } from "../Order2App"

jest.mock("System/Hooks/useRouter")
jest.mock("System/Router/Utils/routeUtils")
jest.mock("Utils/getENV")

const mockUseRouter = useRouter as jest.Mock
const mockFindCurrentRoute = findCurrentRoute as jest.Mock
const mockGetENV = getENV as jest.Mock

type TransitionHandler = (
  newLocation: { pathname?: string; action?: string } | null,
) => boolean | string

let transitionHandler: TransitionHandler | null = null

describe("Order2App", () => {
  beforeEach(() => {
    jest.clearAllMocks()
    transitionHandler = null
    mockFindCurrentRoute.mockReturnValue({})
    mockGetENV.mockReturnValue(false)
    mockUseRouter.mockReturnValue({
      router: {
        addNavigationListener: jest.fn((handler: TransitionHandler) => {
          transitionHandler = handler
          return jest.fn()
        }),
      },
      match: {},
    })
  })

  describe("leaving the order flow", () => {
    const leaveTransition = { pathname: "/artwork/foo", action: "POP" }

    beforeEach(() => {
      mockFindCurrentRoute.mockReturnValue({ shouldWarnBeforeLeaving: true })
    })

    it("warns before leaving on desktop", () => {
      mockGetENV.mockReturnValue(false) // IS_MOBILE
      render(<Order2App>children</Order2App>)

      expect(transitionHandler?.(leaveTransition)).toBe(
        "Are you sure you want to leave? Your changes will not be saved.",
      )
    })

    it("exits cleanly without warning on mobile web (swipe-back)", () => {
      mockGetENV.mockReturnValue(true) // IS_MOBILE
      render(<Order2App>children</Order2App>)

      expect(transitionHandler?.(leaveTransition)).toBe(true)
    })

    it("never warns when navigating within the order flow", () => {
      mockGetENV.mockReturnValue(false)
      render(<Order2App>children</Order2App>)

      expect(
        transitionHandler?.({
          pathname: "/orders2/123/checkout",
          action: "POP",
        }),
      ).toBe(true)
    })
  })
})
