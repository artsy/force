import type { MarkAllAsReadPanelProps } from "Components/Notifications/MarkAllAsReadPanel"

export type NotificationListMode = "dropdown" | "page"

export interface NotificationsWrapperProps extends MarkAllAsReadPanelProps {
  mode: NotificationListMode
  onHide?: () => void
}
