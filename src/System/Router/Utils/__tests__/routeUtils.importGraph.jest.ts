// Many tests import routeUtils. If the route table (which imports every app)
// gets back into its import graph, directly or through another module, Jest's
// related-test selection treats almost every test as related to almost every
// file, and partial CI runs go back to running the whole suite.
jest.mock("routes", () => {
  throw new Error("routeUtils must not import the route table (src/routes)")
})

describe("routeUtils import graph", () => {
  it("does not include the route table", () => {
    expect(() => {
      jest.isolateModules(() => {
        require("System/Router/Utils/routeUtils")
      })
    }).not.toThrow()
  })
})
