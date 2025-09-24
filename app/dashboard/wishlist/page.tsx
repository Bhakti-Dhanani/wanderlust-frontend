import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { Wishlist } from "@/components/dashboard/wishlist"

export const metadata: Metadata = {
  title: "My Wishlist - Wanderlust",
  description: "Your saved destinations and experiences",
}

export default function WishlistPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="container py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <DashboardSidebar />
            </div>
            <div className="lg:col-span-3">
              <Wishlist />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
