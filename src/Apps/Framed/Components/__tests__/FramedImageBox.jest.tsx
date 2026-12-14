import { fireEvent, render, screen } from "@testing-library/react"
import { FramedImageBox } from "Apps/Framed/Components/FramedImageBox"

const getWidths = (img: HTMLElement) => {
  const srcSet = img.getAttribute("srcset") ?? ""

  return srcSet.split(", ").map(entry => {
    const [url, density] = entry.split(" ")
    // The Gemini host is unset in tests, so read only the query string
    const query = new URLSearchParams(url.split("?")[1])
    return { width: query.get("width"), density }
  })
}

describe("FramedImageBox", () => {
  it("keeps the work’s shape and asks for enough pixels to cover the box", () => {
    // A landscape work (2:1) in a square box needs twice the box width
    render(
      <FramedImageBox
        image={{
          url: "https://d32dm0rphc51dk.cloudfront.net/abc/main.jpg",
          aspectRatio: 2,
          width: 4000,
          height: 2000,
        }}
        alt="Work"
        maxSize={{ width: 100, height: 100 }}
        isLazy={false}
      />,
    )

    expect(getWidths(screen.getByAltText("Work"))).toEqual([
      { width: "200", density: "1x" },
      { width: "400", density: "2x" },
      { width: "600", density: "3x" },
    ])
  })

  it("uses the box width when the work is narrower than the box", () => {
    render(
      <FramedImageBox
        image={{
          url: "https://d32dm0rphc51dk.cloudfront.net/abc/main.jpg",
          aspectRatio: 0.5,
          width: 1000,
          height: 2000,
        }}
        alt="Work"
        maxSize={{ width: 300, height: 200 }}
        isLazy={false}
      />,
    )

    expect(getWidths(screen.getByAltText("Work"))[0].width).toBe("300")
  })

  it("never hides the image itself", () => {
    // Palette’s Image hid itself after a settle it decided on, and on iOS
    // WebKit that left story images blank even once they had loaded
    render(
      <FramedImageBox
        image={{
          url: "https://d32dm0rphc51dk.cloudfront.net/abc/main.jpg",
          aspectRatio: 1,
          width: 1000,
          height: 1000,
        }}
        alt="Work"
        maxSize={{ width: 100, height: 100 }}
        isLazy={false}
      />,
    )

    const image = screen.getByAltText("Work")
    fireEvent.error(image)

    expect(image).not.toHaveStyle({ opacity: "0" })
    expect(image).toBeVisible()
  })

  it("lets the browser lazy-load images below the fold", () => {
    render(
      <FramedImageBox
        image={{
          url: "https://d32dm0rphc51dk.cloudfront.net/abc/main.jpg",
          aspectRatio: 1,
          width: 1000,
          height: 1000,
        }}
        alt="Work"
        maxSize={{ width: 100, height: 100 }}
      />,
    )

    expect(screen.getByAltText("Work")).toHaveAttribute("loading", "lazy")
  })
})
