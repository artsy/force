import { userIsAdmin, userIsTeam } from "../user"

describe("user", () => {
  describe("userIsAdmin", () => {
    it("returns undefined if user is undefined", () => {
      const user: User = undefined

      const result = userIsAdmin(user)

      expect(result).toEqual(false)
    })

    it("returns false if user is not of type 'Admin'", () => {
      const user: User = {
        type: "Sous-Chef",
      }

      const result = userIsAdmin(user)

      expect(result).toEqual(false)
    })

    it("returns true if user is of type 'Admin'", () => {
      const user: User = {
        type: "Admin",
      }

      const result = userIsAdmin(user)

      expect(result).toEqual(true)
    })
  })

  describe("userIsTeam", () => {
    it("returns undefined if user is undefined", () => {
      const user: User = undefined

      const result = userIsTeam(user)

      expect(result).toEqual(false)
    })

    it("returns false if user roles do not include 'team'", () => {
      const user: User = {
        roles: ["genomer"],
      }

      const result = userIsTeam(user)

      expect(result).toEqual(false)
    })

    it("returns true if user is of type 'Team'", () => {
      const user: User = {
        roles: ["team"],
      }

      const result = userIsTeam(user)

      expect(result).toEqual(true)
    })
  })
})
