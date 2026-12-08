import { Column, GridColumns } from "@artsy/palette"
import type { FC, ReactNode } from "react"

const CONTENT_SPAN = 7
const SIDEBAR_SPAN = 4

export interface TwoColumnLayoutProps {
  Content: ReactNode
  Sidebar: ReactNode
  noRowGap?: boolean
}

export const TwoColumnLayout: FC<
  React.PropsWithChildren<TwoColumnLayoutProps>
> = ({ Content, Sidebar, noRowGap }) => (
  <GridColumns gridRowGap={noRowGap ? 0 : undefined}>
    <Column span={[12, CONTENT_SPAN]}>{Content}</Column>
    <Column display={["none", "block"]} span={1} />
    <Column span={[12, SIDEBAR_SPAN]}>{Sidebar}</Column>
  </GridColumns>
)
