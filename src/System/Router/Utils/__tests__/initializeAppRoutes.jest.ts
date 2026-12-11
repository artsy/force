import { initializeAppRoutes } from "System/Router/Utils/initializeAppRoutes"
import { getRoutes } from "System/Router/Utils/routeUtils"

jest.mock("routes", () => ({
  getAppRoutes: () => [{ path: "/artist" }],
}))

describe("initializeAppRoutes", () => {
  it("registers the app routes with routeUtils", () => {
    initializeAppRoutes()

    expect(getRoutes().routePaths).toEqual(["/artist"])
  })
})
