import { isFramedPromoShowing } from "Apps/Framed/Utils/isFramedPromoShowing"

describe("isFramedPromoShowing", () => {
  it("shows from 10:00 London time on 17 December 2026, as the app’s quick link does", () => {
    expect(isFramedPromoShowing(new Date("2026-12-17T09:59:59Z"))).toBe(false)
    expect(isFramedPromoShowing(new Date("2026-12-17T10:00:00Z"))).toBe(true)
  })

  it("stops at the start of 8 January 2027", () => {
    expect(isFramedPromoShowing(new Date("2027-01-07T23:59:59Z"))).toBe(true)
    expect(isFramedPromoShowing(new Date("2027-01-08T00:00:00Z"))).toBe(false)
  })
})
