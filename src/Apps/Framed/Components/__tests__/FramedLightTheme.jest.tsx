import { Text, Theme } from "@artsy/palette"
import { render, screen } from "@testing-library/react"
import { FramedLightTheme } from "Apps/Framed/Components/FramedLightTheme"

describe("FramedLightTheme", () => {
  it("keeps light-theme colours for users who chose the Dark theme", () => {
    render(
      <Theme theme="dark">
        <FramedLightTheme>
          <Text color="mono0">On ink</Text>
          <span>Unstyled</span>
        </FramedLightTheme>
      </Theme>,
    )

    expect(getComputedStyle(screen.getByText("On ink")).color).toBe(
      "rgb(255, 255, 255)",
    )
    // Text with no colour of its own inherits black, not the dark body's
    const wrapper = screen.getByText("Unstyled").parentElement as HTMLElement
    // Sections with no band colour sit on this, not the dark body
    expect(getComputedStyle(wrapper).backgroundColor).toBe(
      "rgb(255, 255, 255)",
    )
    expect(getComputedStyle(wrapper).color).toBe(
      "rgb(0, 0, 0)",
    )
  })
})
