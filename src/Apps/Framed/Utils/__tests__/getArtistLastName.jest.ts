import { getArtistLastName } from "Apps/Framed/Utils/getArtistLastName"

describe("getArtistLastName", () => {
  it("uses the last word of the name", () => {
    expect(getArtistLastName("Yayoi Kusama")).toEqual("Kusama")
    expect(getArtistLastName("Wifredo  Lam ")).toEqual("Lam")
  })

  it("keeps single names whole", () => {
    expect(getArtistLastName("Diambe")).toEqual("Diambe")
  })
})
