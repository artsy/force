import { getFramedLoginUrl } from "Apps/Framed/Utils/getFramedLoginUrl"

const EMAIL_SEARCH =
  "?utm_source=braze&utm_medium=email&utm_campaign=artsy-framed-2026&utm_term=artsy-framed-12-18-26"

describe("getFramedLoginUrl", () => {
  it("sends people back to the page they came for, query string and all", () => {
    const url = new URL(
      getFramedLoginUrl({ path: "/framed/2026", search: EMAIL_SEARCH }),
      "https://www.artsy.net",
    )

    expect(url.searchParams.get("redirectTo")).toBe(
      `/framed/2026${EMAIL_SEARCH}`,
    )
  })

  it("keeps the email’s UTM tags on the login page itself", () => {
    // The login page is the first page view for logged-out visitors, so it
    // must carry the campaign too
    const url = new URL(
      getFramedLoginUrl({ path: "/framed/2026", search: EMAIL_SEARCH }),
      "https://www.artsy.net",
    )

    expect(url.pathname).toBe("/login")
    expect(url.searchParams.get("utm_source")).toBe("braze")
    expect(url.searchParams.get("utm_medium")).toBe("email")
    expect(url.searchParams.get("utm_campaign")).toBe("artsy-framed-2026")
    expect(url.searchParams.get("utm_term")).toBe("artsy-framed-12-18-26")
  })

  it("copies only UTM tags onto the login page", () => {
    const url = new URL(
      getFramedLoginUrl({
        path: "/framed/2026/stories",
        search: "?utm_campaign=artsy-framed-2026&foo=bar",
      }),
      "https://www.artsy.net",
    )

    expect(url.searchParams.get("foo")).toBeNull()
    expect(url.searchParams.get("redirectTo")).toBe(
      "/framed/2026/stories?utm_campaign=artsy-framed-2026&foo=bar",
    )
  })

  it("is a plain login link when there's no query string", () => {
    expect(getFramedLoginUrl({ path: "/framed/2026", search: "" })).toBe(
      "/login?redirectTo=%2Fframed%2F2026",
    )
  })
})
