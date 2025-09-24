import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { DestinationManagement } from "@/components/admin/destination-management"

export default function AdminDestinations() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Destination Management</h1>
          <p className="text-gray-600 mt-2">Add, edit, and manage travel destinations and packages.</p>
        </div>
        <DestinationManagement />
      </div>
    </div>
  )
}
