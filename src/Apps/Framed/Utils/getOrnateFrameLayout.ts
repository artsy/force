/**
 * The nocturne frame is cut into pieces (see `public/images/framed/frame`):
 * fixed corners and middle ornaments, with plain rules between them that
 * stretch. These are the pieces' sizes in the 1800 × 1974 source.
 */
export const ORNATE_FRAME_SOURCE = {
  /** Corner, middle ornament, corner */
  columns: [741, 318, 741],
  /** Corner, side vine, corner */
  rows: [491, 968, 515],
}

export interface OrnateFrameLayout {
  /** Corner, rule, ornament, rule, corner, in whole pixels */
  columns: number[]
  /** Corner, rule, vine, rule, corner, in whole pixels */
  rows: number[]
}

interface GetOrnateFrameLayoutParams {
  width: number
  height: number
}

/**
 * Scales the frame to fit the shorter way, then stretches the plain rules
 * the longer way. Whole pixels keep the pieces from showing hairline seams.
 */
export const getOrnateFrameLayout = ({
  width,
  height,
}: GetOrnateFrameLayoutParams): OrnateFrameLayout => {
  const { columns, rows } = ORNATE_FRAME_SOURCE
  const scale = Math.min(width / sum(columns), height / sum(rows))

  return {
    columns: withRules({ fixed: columns, scale, total: width }),
    rows: withRules({ fixed: rows, scale, total: height }),
  }
}

const withRules = ({
  fixed,
  scale,
  total,
}: {
  fixed: number[]
  scale: number
  total: number
}) => {
  const [start, middle, end] = fixed.map(size => {
    return Math.floor(size * scale)
  })
  const spare = total - start - middle - end
  const before = Math.floor(spare / 2)

  return [start, before, middle, spare - before, end]
}

const sum = (values: number[]) => {
  return values.reduce((total, value) => total + value, 0)
}
