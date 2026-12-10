import { formatFramedCount } from "Apps/Framed/Utils/formatFramedCount"

describe("formatFramedCount", () => {
  it("shows counts below the floor as “<floor”", () => {
    expect(formatFramedCount({ count: 9, floor: 10 })).toEqual("<10")
    expect(formatFramedCount({ count: "29", floor: 30 })).toEqual("<30")
  })

  it("shows the export's bucketed text as “<floor”", () => {
    expect(formatFramedCount({ count: "Under 10", floor: 10 })).toEqual("<10")
    expect(formatFramedCount({ count: "Less than 30", floor: 30 })).toEqual(
      "<30"
    )
  })

  it("reads counts that already have thousands separators", () => {
    expect(formatFramedCount({ count: "1,284", floor: 10 })).toEqual("1,284")
  })

  it("shows unexpected text as given", () => {
    expect(formatFramedCount({ count: "n/a", floor: 10 })).toEqual("n/a")
  })

  it("adds thousands separators", () => {
    expect(formatFramedCount({ count: "1284", floor: 10 })).toEqual("1,284")
    expect(formatFramedCount({ count: 10, floor: 10 })).toEqual("10")
  })
})
