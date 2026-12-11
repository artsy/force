import { getShippableCountries } from "../addressUtils"

describe("addressUtils", () => {
  describe("getShippableCountries", () => {
    it("filters countries to only include shippable ones", () => {
      const availableShippingCountries = ["US", "CA", "GB"]
      const result = getShippableCountries(availableShippingCountries)

      expect(result.length).toBeGreaterThan(0)
      expect(
        result.every(country =>
          availableShippingCountries
            .map(c => c.toLowerCase())
            .includes(country.value),
        ),
      ).toBe(true)
    })

    it("returns empty array when shipping countries list is empty", () => {
      const result = getShippableCountries([])
      expect(result.length).toBe(0)
    })

    it("handles case-insensitive matching", () => {
      const availableShippingCountries = ["us", "CA", "gb"]
      const result = getShippableCountries(availableShippingCountries)

      expect(result.length).toBeGreaterThan(0)
      expect(result.some(country => country.value === "us")).toBe(true)
      expect(result.some(country => country.value === "ca")).toBe(true)
      expect(result.some(country => country.value === "gb")).toBe(true)
    })
  })
})
