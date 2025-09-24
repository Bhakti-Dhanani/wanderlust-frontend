"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { CalendarDays, Users, Star, Shield, CreditCard } from "lucide-react"

interface BookingWidgetProps {
  destinationId: string
}

const bookingDataMap: Record<string, any> = {
  "paris-hotel": {
    price: 449,
    originalPrice: 599,
    discount: 25,
    rating: 4.6,
    reviews: 3421,
    taxes: 65,
    serviceFee: 40,
    unit: "per night",
  },
  "tokyo-experience": {
    price: 399,
    originalPrice: 500,
    discount: 20,
    rating: 4.9,
    reviews: 2156,
    taxes: 55,
    serviceFee: 35,
    unit: "per person",
  },
  "bali-resort": {
    price: 249,
    originalPrice: 350,
    discount: 29,
    rating: 4.7,
    reviews: 1893,
    taxes: 35,
    serviceFee: 25,
    unit: "per night",
  },
  "santorini-villa": {
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.8,
    reviews: 1247,
    taxes: 45,
    serviceFee: 30,
    unit: "per night",
  },
  "maldives-resort": {
    price: 549,
    originalPrice: 750,
    discount: 27,
    rating: 4.5,
    reviews: 1654,
    taxes: 80,
    serviceFee: 50,
    unit: "per night",
  },
  "machu-picchu": {
    price: 599,
    originalPrice: 799,
    discount: 25,
    rating: 4.9,
    reviews: 987,
    taxes: 85,
    serviceFee: 55,
    unit: "per person",
  },
}

export function BookingWidget({ destinationId }: BookingWidgetProps) {
  const router = useRouter()
  const [checkIn, setCheckIn] = useState("2025-03-15")
  const [checkOut, setCheckOut] = useState("2025-03-20")
  const [guests, setGuests] = useState("2")

  const bookingData = bookingDataMap[destinationId] || bookingDataMap["santorini-villa"]

  const nights = 5 // Calculate based on dates
  const isPerPerson = bookingData.unit === "per person"
  const quantity = isPerPerson ? Number.parseInt(guests) : nights
  const subtotal = bookingData.price * quantity
  const total = subtotal + bookingData.taxes + bookingData.serviceFee

  const handleBooking = () => {
    router.push(`/booking/${destinationId}`)
  }

  return (
    <div className="space-y-6">
      <Card className="sticky top-6">
        <CardHeader>
          <CardTitle className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="flex items-baseline gap-2 flex-wrap">
                {bookingData.originalPrice && (
                  <span className="text-lg text-muted-foreground line-through">${bookingData.originalPrice}</span>
                )}
                <span className="text-xl md:text-2xl font-bold text-primary">${bookingData.price}</span>
                <span className="text-muted-foreground text-sm md:text-base">{bookingData.unit}</span>
              </div>
              {bookingData.discount && (
                <Badge variant="destructive" className="mt-1">
                  {bookingData.discount}% OFF
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="font-medium">{bookingData.rating}</span>
              <span className="text-sm text-muted-foreground">({bookingData.reviews})</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="checkin" className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                {isPerPerson ? "Start Date" : "Check-in"}
              </Label>
              <Input id="checkin" type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="checkout" className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                {isPerPerson ? "End Date" : "Check-out"}
              </Label>
              <Input id="checkout" type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="guests" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              {isPerPerson ? "Participants" : "Guests"}
            </Label>
            <Input
              id="guests"
              type="number"
              min="1"
              max="8"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </div>

          <Button className="w-full" size="lg" onClick={handleBooking}>
            {isPerPerson ? "Book Experience" : "Reserve Now"}
          </Button>

          <div className="text-center text-sm text-muted-foreground">You won't be charged yet</div>

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>
                ${bookingData.price} × {quantity} {isPerPerson ? "participants" : "nights"}
              </span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Taxes & fees</span>
              <span>${bookingData.taxes}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Service fee</span>
              <span>${bookingData.serviceFee}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>${total}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trust & Safety */}
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-4 w-4 text-green-600" />
              <span>Secure payment processing</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <CreditCard className="h-4 w-4 text-green-600" />
              <span>Free cancellation until 24h before</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Star className="h-4 w-4 text-green-600" />
              <span>Best price guarantee</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
