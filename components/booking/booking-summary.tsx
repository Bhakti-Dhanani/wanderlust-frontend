"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Calendar, Users, Shield, CreditCard } from "lucide-react"

interface BookingSummaryProps {
  propertyId: string
}

const destinationDataMap: Record<string, any> = {
  "paris-hotel": {
    name: "Paris, France",
    location: "Île-de-France, France",
    image: "/paris-france-eiffel-tower-romantic.jpg",
    rating: 4.8,
    reviews: 1247,
    category: "City Destination",
    type: "accommodation",
    roomType: "Deluxe Room with City View",
  },
  "tokyo-experience": {
    name: "Tokyo, Japan",
    location: "Kanto Region, Japan",
    image: "/tokyo-japan-city-skyline-neon-lights.jpg",
    rating: 4.9,
    reviews: 892,
    category: "Cultural Experience",
    type: "experience",
    experienceType: "Cultural City Tour with Local Guide",
  },
  "bali-resort": {
    name: "Bali, Indonesia",
    location: "Indonesian Archipelago",
    image: "/bali-tropical-paradise-rice-terraces.jpg",
    rating: 4.7,
    reviews: 2156,
    category: "Tropical Destination",
    type: "accommodation",
    roomType: "Ocean View Villa with Private Pool",
  },
  "santorini-villa": {
    name: "Santorini, Greece",
    location: "Cyclades, Greece",
    image: "/santorini-white-blue.png",
    rating: 4.9,
    reviews: 743,
    category: "Island Destination",
    type: "accommodation",
    roomType: "Luxury Villa with Caldera View",
  },
  "maldives-resort": {
    name: "Maldives",
    location: "Indian Ocean",
    image: "/maldives-overwater-bungalows-crystal-clear-water.jpg",
    rating: 4.8,
    reviews: 1089,
    category: "Luxury Resort Destination",
    type: "accommodation",
    roomType: "Overwater Bungalow with Glass Floor",
  },
}

const bookingDetails = {
  checkIn: "March 15, 2025",
  checkOut: "March 20, 2025",
  nights: 5,
  guests: 2,
  rooms: 1,
}

const pricingMap: Record<string, any> = {
  "paris-hotel": {
    basePrice: 299,
    nights: 5,
    subtotal: 1495,
    taxes: 179,
    serviceFee: 89,
    total: 1763,
  },
  "tokyo-experience": {
    basePrice: 150,
    participants: 2,
    subtotal: 300,
    taxes: 40,
    serviceFee: 30,
    total: 370,
  },
  "bali-resort": {
    basePrice: 180,
    nights: 5,
    subtotal: 900,
    taxes: 135,
    serviceFee: 65,
    total: 1100,
  },
  "santorini-villa": {
    basePrice: 450,
    nights: 5,
    subtotal: 2250,
    taxes: 338,
    serviceFee: 162,
    total: 2750,
  },
  "maldives-resort": {
    basePrice: 800,
    nights: 5,
    subtotal: 4000,
    taxes: 600,
    serviceFee: 300,
    total: 4900,
  },
}

export function BookingSummary({ propertyId }: BookingSummaryProps) {
  const destinationData = destinationDataMap[propertyId] || destinationDataMap["paris-hotel"]
  const pricing = pricingMap[propertyId] || pricingMap["paris-hotel"]
  const isExperience = destinationData.type === "experience"

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Booking Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Property Info */}
          <div className="flex gap-3">
            <img
              src={destinationData.image || "/placeholder.svg"}
              alt={destinationData.name}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div className="flex-1">
              <h4 className="font-semibold text-sm">{destinationData.name}</h4>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span>{destinationData.location}</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-xs">
                  {destinationData.category}
                </Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs">{destinationData.rating}</span>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Booking Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>
                {bookingDetails.checkIn} - {bookingDetails.checkOut}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span>
                {bookingDetails.guests} {isExperience ? "participants" : "guests"}
                {!isExperience && ` • ${bookingDetails.rooms} room • ${bookingDetails.nights} nights`}
              </span>
            </div>
            <div className="text-sm">
              <span className="font-medium">{isExperience ? "Experience:" : "Accommodation:"}</span>{" "}
              {isExperience ? destinationData.experienceType : destinationData.roomType}
            </div>
          </div>

          <Separator />

          {/* Pricing Breakdown */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>
                ${pricing.basePrice} ×{" "}
                {isExperience ? `${pricing.participants} participants` : `${pricing.nights} nights`}
              </span>
              <span>${pricing.subtotal}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Taxes & fees</span>
              <span>${pricing.taxes}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Service fee</span>
              <span>${pricing.serviceFee}</span>
            </div>
            <Separator />
            <div className="flex justify-between font-semibold">
              <span>Total</span>
              <span>${pricing.total}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security & Trust */}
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
