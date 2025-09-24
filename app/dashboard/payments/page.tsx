import type { Metadata } from "next"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { PaymentMethods } from "@/components/dashboard/payment-methods"

export const metadata: Metadata = {
  title: "Payment Methods - Wanderlust",
  description: "Manage your payment methods and billing information",
}

export default function PaymentMethodsPage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <DashboardSidebar />
          </div>
          <div className="lg:col-span-3">
            <PaymentMethods />
          </div>
        </div>
      </div>
    </div>
  )
}
