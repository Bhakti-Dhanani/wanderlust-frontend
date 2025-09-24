import type { Metadata } from "next"
import { BookingForm } from "@/components/booking/booking-form"
import { BookingSummary } from "@/components/booking/booking-summary"

export const metadata: Metadata = {
  title: "Book Your Stay - Wanderlust",
  description: "Complete your booking",
}

export default function BookingPage({ params }: { params: { id: string } }) {
  return (
    <div className="py-6 md:py-8">
      <div className="container px-4 md:px-6">
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">Complete Your Booking</h1>
          <p className="text-muted-foreground">You're just a few steps away from your amazing trip</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2">
            <BookingForm propertyId={params.id} />
          </div>
          <div className="lg:col-span-1">
            <BookingSummary propertyId={params.id} />
          </div>
        </div>
      </div>
    </div>
  )
}
