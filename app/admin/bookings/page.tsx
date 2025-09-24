import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { BookingManagement } from "@/components/admin/booking-management"

export default function AdminBookings() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Booking Management</h1>
          <p className="text-gray-600 mt-2">View and manage all bookings, payments, and reservations.</p>
        </div>
        <BookingManagement />
      </div>
    </div>
  )
}
