export type Numeric = number | "*"
export type CustomRange = Numeric[]

export const getRangeValue = (value: CustomRange[number]) => {
  return value === "*" || value === 0 ? "" : value
}
