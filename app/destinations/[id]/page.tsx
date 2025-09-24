import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { DestinationHero } from "@/components/destinations/destination-hero"
import { DestinationTabs } from "@/components/destinations/destination-tabs"
import { BookingWidget } from "@/components/destinations/booking-widget"

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const destinationNames: Record<string, string> = {
    santorini: "Santorini, Greece - Wanderlust",
    tokyo: "Tokyo, Japan - Wanderlust",
    bali: "Bali, Indonesia - Wanderlust",
    paris: "Paris, France - Wanderlust",
    maldives: "Maldives - Wanderlust",
    iceland: "Reykjavik, Iceland - Wanderlust",
  }

  const destinationDescriptions: Record<string, string> = {
    santorini: "Discover the stunning sunsets and white-washed buildings of Santorini, Greece",
    tokyo: "Explore the modern metropolis of Tokyo blending traditional culture with cutting-edge technology",
    bali: "Experience the tropical paradise of Bali with ancient temples and pristine beaches",
    paris: "Visit the City of Light with iconic landmarks and world-class museums",
    maldives: "Relax in luxury overwater bungalows in crystal-clear turquoise waters",
    iceland: "Witness the land of fire and ice with stunning natural phenomena",
  }

  return {
    title: destinationNames[params.id] || "Destination - Wanderlust",
    description: destinationDescriptions[params.id] || "Discover amazing travel destinations with Wanderlust",
  }
}

export default function DestinationPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <DestinationHero destinationId={params.id} />
        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <DestinationTabs destinationId={params.id} />
            </div>
            <div className="lg:col-span-1">
              <BookingWidget destinationId={params.id} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
