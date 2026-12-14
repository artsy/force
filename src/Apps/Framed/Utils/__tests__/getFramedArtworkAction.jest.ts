import {
  getFramedRecommendationAction,
  getFramedWallAction,
} from "Apps/Framed/Utils/getFramedArtworkAction"

const forSale = {
  isSold: false,
  isForSale: true,
  isAcquireable: false,
  isOfferable: false,
  isInquireable: false,
}

describe("getFramedWallAction", () => {
  it("is “Shop Now” for a work for sale", () => {
    expect(getFramedWallAction(forSale)).toEqual("Shop Now")
  })

  it("is “See It Again” for a sold or closed work", () => {
    expect(getFramedWallAction({ ...forSale, isSold: true })).toEqual(
      "See It Again"
    )
    expect(getFramedWallAction({ ...forSale, isForSale: false })).toEqual(
      "See It Again"
    )
  })
})

describe("getFramedRecommendationAction", () => {
  it("follows how the work can be bought", () => {
    expect(
      getFramedRecommendationAction({ ...forSale, isAcquireable: true })
    ).toEqual("Purchase")
    expect(
      getFramedRecommendationAction({ ...forSale, isOfferable: true })
    ).toEqual("Make an Offer")
    expect(
      getFramedRecommendationAction({ ...forSale, isInquireable: true })
    ).toEqual("Inquire")
  })

  it("prefers Purchase over Make an Offer", () => {
    expect(
      getFramedRecommendationAction({
        ...forSale,
        isAcquireable: true,
        isOfferable: true,
      })
    ).toEqual("Purchase")
  })
})
