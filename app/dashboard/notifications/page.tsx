import type { Metadata } from "next"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { NotificationSettings } from "@/components/dashboard/notification-settings"

export const metadata: Metadata = {
  title: "Notifications - Wanderlust",
  description: "Manage your notification preferences",
}

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <DashboardSidebar />
          </div>
          <div className="lg:col-span-3">
            <NotificationSettings />
          </div>
        </div>
      </div>
    </div>
  )
}
