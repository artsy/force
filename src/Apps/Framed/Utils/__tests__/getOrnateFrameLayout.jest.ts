import { getOrnateFrameLayout } from "Apps/Framed/Utils/getOrnateFrameLayout"

const sum = (values: number[]) => {
  return values.reduce((total, value) => total + value, 0)
}

describe("getOrnateFrameLayout", () => {
  it("fills a story slide exactly, in whole pixels", () => {
    const { columns, rows } = getOrnateFrameLayout({ width: 540, height: 960 })

    expect(sum(columns)).toBe(540)
    expect(sum(rows)).toBe(960)
    expect([...columns, ...rows].every(Number.isInteger)).toBe(true)
  })

  it("keeps the ornaments at one size and stretches only the plain rules", () => {
    const tall = getOrnateFrameLayout({ width: 540, height: 960 })
    const taller = getOrnateFrameLayout({ width: 540, height: 1200 })

    // Rows: corner, rule, vine, rule, corner
    expect([tall.rows[0], tall.rows[2], tall.rows[4]]).toEqual([
      taller.rows[0],
      taller.rows[2],
      taller.rows[4],
    ])
    expect(taller.rows[1] + taller.rows[3]).toBe(
      tall.rows[1] + tall.rows[3] + 240,
    )
  })

  it("stretches sideways too when the box is wider than tall", () => {
    const { columns, rows } = getOrnateFrameLayout({ width: 960, height: 540 })

    expect(sum(columns)).toBe(960)
    expect(sum(rows)).toBe(540)
    expect(columns[1] + columns[3]).toBeGreaterThan(0)
  })
})
