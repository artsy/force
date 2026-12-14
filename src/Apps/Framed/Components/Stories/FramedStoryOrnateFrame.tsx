import { Box, CSSGrid } from "@artsy/palette"
import {
  FRAMED_STORY_HEIGHT,
  FRAMED_STORY_WIDTH,
} from "Apps/Framed/Components/Stories/FramedStoryFrame"
import { getOrnateFrameLayout } from "Apps/Framed/Utils/getOrnateFrameLayout"
import type * as React from "react"

const PIECES_PATH = "/images/framed/frame"

/**
 * Piece in each cell of the 5 × 5 grid, row by row. `run-*` pieces are
 * one-pixel slices of the plain rules, stretched to fill their cell.
 */
const GRID = [
  ["top-left", "run-top", "top", "run-top", "top-right"],
  ["run-left", null, null, null, "run-right"],
  ["left", null, null, null, "right"],
  ["run-left", null, null, null, "run-right"],
  ["bottom-left", "run-bottom", "bottom", "run-bottom", "bottom-right"],
]

/**
 * The frame starts below the on-screen progress bars and share and close
 * buttons, which sit in the slide's top 50px, so its corners never cover them.
 * It stops as far from the bottom, so it sits centred on the slide.
 */
export const FRAMED_STORY_ORNATE_FRAME_INSET = 52

interface FramedStoryOrnateFrameProps {
  top?: number
  width?: number
  height?: number
}

/**
 * The nocturne frame from the page header, cut into pieces so it can run
 * taller or wider than the original without stretching its ornaments.
 */
export const FramedStoryOrnateFrame: React.FC<FramedStoryOrnateFrameProps> = ({
  top = FRAMED_STORY_ORNATE_FRAME_INSET,
  width = FRAMED_STORY_WIDTH,
  height = FRAMED_STORY_HEIGHT - 2 * FRAMED_STORY_ORNATE_FRAME_INSET,
}) => {
  const { columns, rows } = getOrnateFrameLayout({ width, height })

  return (
    <CSSGrid
      data-testid="framed-story-ornate-frame"
      aria-hidden
      position="absolute"
      top={top}
      left={0}
      width={width}
      height={height}
      gridTemplateColumns={columns.map(toPx).join(" ")}
      gridTemplateRows={rows.map(toPx).join(" ")}
      style={{ pointerEvents: "none" }}
    >
      {GRID.flatMap((row, rowIndex) => {
        return row.map((piece, columnIndex) => {
          const key = `${rowIndex}-${columnIndex}`

          if (!piece) return <Box key={key} />

          return (
            <img
              key={key}
              src={`${PIECES_PATH}/${piece}.png`}
              alt=""
              style={{ display: "block", width: "100%", height: "100%" }}
            />
          )
        })
      })}
    </CSSGrid>
  )
}

const toPx = (value: number) => {
  return `${value}px`
}
