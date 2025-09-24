import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DestinationHero } from "@/components/destinations/destination-hero"
import { DestinationTabs } from "@/components/destinations/destination-tabs"
import { BookingWidget } from "@/components/destinations/booking-widget"

export const metadata: Metadata = {
  title: "Tokyo Cultural Experience - Wanderlust",
  description: "Immerse yourself in authentic Japanese culture with expert local guides",
}

export default function TokyoExperiencePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <DestinationHero destinationId="tokyo-experience" />
        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <DestinationTabs destinationId="tokyo-experience" />
            </div>
            <div className="lg:col-span-1">
              <BookingWidget destinationId="tokyo-experience" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
