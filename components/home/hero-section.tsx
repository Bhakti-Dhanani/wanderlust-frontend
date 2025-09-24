"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { CalendarDays, MapPin, Users, Search } from "lucide-react"

export function HeroSection() {
  const router = useRouter()
  const [destination, setDestination] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")
  const [guests, setGuests] = useState("2")

  const handleSearch = () => {
    const searchParams = new URLSearchParams({
      destination: destination || "Paris, France",
      checkIn: checkIn || "2025-03-15",
      checkOut: checkOut || "2025-03-20",
      guests: guests || "2",
    })
    router.push(`/search?${searchParams.toString()}`)
  }

  return (
    <section className="relative min-h-[600px] flex items-center justify-center bg-gradient-to-br from-primary/10 via-accent/5 to-background">
      <div className="absolute inset-0 bg-[url('/beautiful-travel-landscape-with-mountains-and-ocea.jpg')] bg-cover bg-center opacity-10" />

      <div className="container relative z-10 text-center space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-balance">
            Discover Your Next
            <span className="text-primary"> Adventure</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Explore breathtaking destinations, book unique experiences, and create memories that last a lifetime
          </p>
        </div>

        <Card className="max-w-4xl mx-auto p-6 bg-card/95 backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="destination" className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Destination
              </Label>
              <Input
                id="destination"
                placeholder="Where to?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkin" className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                Check-in
              </Label>
              <Input id="checkin" type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkout" className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                Check-out
              </Label>
              <Input id="checkout" type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="guests" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Guests
              </Label>
              <Input
                id="guests"
                type="number"
                min="1"
                max="20"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
              />
            </div>
          </div>

          <Button size="lg" className="w-full mt-6" onClick={handleSearch}>
            <Search className="h-4 w-4 mr-2" />
            Search Destinations
          </Button>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="outline">
            Explore Experiences
          </Button>
          <Button size="lg" variant="outline">
            View Deals
          </Button>
        </div>
      </div>
    </section>
  )
}
