import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DestinationHero } from "@/components/destinations/destination-hero"
import { DestinationTabs } from "@/components/destinations/destination-tabs"
import { BookingWidget } from "@/components/destinations/booking-widget"

export const metadata: Metadata = {
  title: "Maldives Overwater Resort - Wanderlust",
  description: "Luxury overwater bungalows in crystal clear waters",
}

export default function MaldivesResortPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <DestinationHero destinationId="maldives-resort" />
        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <DestinationTabs destinationId="maldives-resort" />
            </div>
            <div className="lg:col-span-1">
              <BookingWidget destinationId="maldives-resort" />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
