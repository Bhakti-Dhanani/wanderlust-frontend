import type { Metadata } from "next"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { UserSettings } from "@/components/dashboard/user-settings"

export const metadata: Metadata = {
  title: "Settings - Wanderlust",
  description: "Manage your account settings and preferences",
}

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <DashboardSidebar />
          </div>
          <div className="lg:col-span-3">
            <UserSettings />
          </div>
        </div>
      </div>
    </div>
  )
}
