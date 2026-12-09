import {
  findCurrentRoute,
  findRoutesByPath,
  getRoutes,
  registerAppRoutes,
} from "System/Router/Utils/routeUtils"
import type { Match, Router } from "found"

describe("routeUtils", () => {
  const mockgetAppRoutes = jest.fn()

  beforeEach(() => {
    mockgetAppRoutes.mockReset()
    registerAppRoutes(mockgetAppRoutes)
  })

  describe("before registerAppRoutes", () => {
    const originalNodeEnv = process.env.NODE_ENV

    afterEach(() => {
      process.env.NODE_ENV = originalNodeEnv
      jest.restoreAllMocks()
    })

    const loadUnregistered = () => {
      let routeUtils!: typeof import("System/Router/Utils/routeUtils")
      jest.isolateModules(() => {
        routeUtils = require("System/Router/Utils/routeUtils")
      })
      return routeUtils
    }

    it("returns no routes and warns once in development", () => {
      process.env.NODE_ENV = "development"
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {})
      const { getRoutes } = loadUnregistered()

      expect(getRoutes().routes).toEqual([])
      getRoutes()

      expect(warn).toHaveBeenCalledTimes(1)
      expect(warn.mock.calls[0][0]).toContain("registerAppRoutes")
    })

    it("does not warn outside development", () => {
      const warn = jest.spyOn(console, "warn").mockImplementation(() => {})
      const { getRoutes } = loadUnregistered()

      expect(getRoutes().routes).toEqual([])
      expect(warn).not.toHaveBeenCalled()
    })
  })

  it("filters * and / routes", () => {
    const routes = [
      {
        path: "foo",
        children: [
          {
            path: "",
          },
          {
            path: "/",
          },
          {
            path: "*",
          },
        ],
      },
    ]

    mockgetAppRoutes.mockImplementation(() => {
      return routes
    })

    expect(getRoutes()).toEqual(
      expect.objectContaining({
        routes,
        routePaths: ["foo"],
      }),
    )
  })

  it("returns deeply nested routes", () => {
    const routes = [
      {
        path: "",
        children: [
          {
            path: "",
          },
          {
            path: "/",
          },
          {
            path: "*",
          },
          {
            path: "foo",
            children: [
              {
                path: "bar",
                children: [
                  {
                    path: "baz",
                    children: [
                      {
                        path: "bam",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ]

    mockgetAppRoutes.mockImplementation(() => {
      return routes
    })

    expect(getRoutes()).toEqual(
      expect.objectContaining({
        routes,
        routePaths: ["", "foo", "foo/bar", "foo/bar/baz", "foo/bar/baz/bam"],
      }),
    )
  })

  it("returns a flat list of routes", () => {
    const routes = [
      {
        path: "foo",
        children: [
          {
            path: "bar",
            children: [
              {
                path: "baz",
                children: [
                  {
                    path: "bam",
                  },
                ],
              },
            ],
          },
        ],
      },
    ]
    mockgetAppRoutes.mockImplementation(() => {
      return routes
    })

    expect(getRoutes()).toEqual(
      expect.objectContaining({
        flatRoutes: [
          {
            path: "foo",
            children: [
              {
                children: [{ children: [{ path: "bam" }], path: "baz" }],
                path: "bar",
              },
            ],
          },
          {
            path: "foo/bar",
            children: [{ children: [{ path: "bam" }], path: "baz" }],
          },
          {
            path: "foo/bar/baz",
            children: [{ path: "bam" }],
          },
          { path: "foo/bar/baz/bam" },
        ],
      }),
    )
  })

  describe("findCurrentRoute", () => {
    const getMatch = (config: Partial<Match>) => ({
      routes: [],
      router: {} as unknown as Router,
      context: {},
      routeIndices: [0],
      location: {} as unknown as Location,
      params: {},
      ...config,
    })

    it("should return a base nested route", () => {
      const match = getMatch({
        routeIndices: [0, 0],
        routes: [
          {
            path: "/artist/:artistID",
            children: [
              {
                path: "/",
              },
            ],
          },
        ],
      })
      expect(findCurrentRoute(match)).toHaveProperty("path", "/")
    })

    it("should return a non-zero nested route", () => {
      const match = getMatch({
        routeIndices: [0, 2],
        routes: [
          {
            path: "/artist/:artistID",
            children: [
              {
                path: "/",
              },
              {
                path: "/about",
              },
              {
                path: "/cv",
              },
            ],
          },
        ],
      })
      expect(findCurrentRoute(match)).toHaveProperty("path", "/cv")
    })

    it("should return a deeply nested route", () => {
      const match = getMatch({
        routeIndices: [0, 3, 0],
        routes: [
          {
            path: "/artist/:artistID",
            children: [
              {
                path: "/",
              },
              {
                path: "/about",
              },
              {
                path: "/cv",
              },
              {
                baz: "/foo",
                children: [
                  {
                    path: "/bar",
                    children: [
                      {
                        path: "/dont-match",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      })

      expect(findCurrentRoute(match)).toHaveProperty("path", "/bar")
    })

    describe("findRoutesByPath", () => {
      it("matches routes by path", () => {
        const routes = [
          {
            path: "artist/:slug",
          },
        ]

        mockgetAppRoutes.mockImplementation(() => {
          return routes
        })

        expect(findRoutesByPath({ path: "artist/andy-warhol" })).toEqual([
          {
            match: {
              index: 0,
              params: { slug: "andy-warhol" },
              path: "artist/andy-warhol",
            },
            route: routes[0],
          },
        ])
      })
    })
  })
})
