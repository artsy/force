import { Box, CSSGrid } from "@artsy/palette"
import { ORNATE_FRAME_SOURCE } from "Apps/Framed/Utils/getOrnateFrameLayout"
import type * as React from "react"

const PIECES_PATH = "/images/framed/frame"

const [CORNER, ORNAMENT] = ORNATE_FRAME_SOURCE.columns
const TOTAL = ORNATE_FRAME_SOURCE.columns.reduce((sum, size) => {
  return sum + size
}, 0)

/** Columns in % of the header's width: corner, rule, ornament, rule, corner */
const COLUMNS = [CORNER, 0, ORNAMENT, 0, CORNER]
  .map(size => {
    return `${((size / TOTAL) * 100).toFixed(4)}%`
  })
  .join(" ")

/** Pieces by row. Fixed pieces keep their shape; `run-*` slices stretch */
const GRID: { piece: string; isRule: boolean }[][] = [
  ["top-left", "run-top", "top", "run-top", "top-right"],
  ["run-left", "", "", "", "run-right"],
  ["left", "", "", "", "right"],
  ["run-left", "", "", "", "run-right"],
  ["bottom-left", "run-bottom", "bottom", "run-bottom", "bottom-right"],
].map(row => {
  return row.map(piece => {
    return { piece, isRule: piece.startsWith("run-") }
  })
})

/**
 * The page header's nocturne frame, cut into the same pieces as the story
 * slides' frame. It scales with the header's width and runs as tall as the
 * header's content needs, without stretching its ornaments.
 */
export const FramedHeroFrame: React.FC = () => {
  return (
    <CSSGrid
      data-testid="framed-hero-ornate-frame"
      aria-hidden
      position="absolute"
      top={0}
      right={0}
      bottom={0}
      left={0}
      gridTemplateColumns={COLUMNS}
      gridTemplateRows="auto minmax(0, 1fr) auto minmax(0, 1fr) auto"
      style={{ pointerEvents: "none" }}
    >
      {GRID.flatMap((row, rowIndex) => {
        return row.map(({ piece, isRule }, columnIndex) => {
          const key = `${rowIndex}-${columnIndex}`

          if (!piece) return <Box key={key} />

          return (
            <img
              key={key}
              src={`${PIECES_PATH}/${piece}.png`}
              alt=""
              style={{
                display: "block",
                width: "100%",
                // Fixed pieces set their row's height from their own shape
                height: isRule ? "100%" : "auto",
              }}
            />
          )
        })
      })}
    </CSSGrid>
  )
}
