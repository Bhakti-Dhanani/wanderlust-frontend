"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, Calendar, Users, Star, Download, MessageCircle, RefreshCw, Search } from "lucide-react"

// Mock booking data
const bookings = [
  {
    id: 1,
    destination: "Le Grand Hotel Paris",
    location: "Paris, France",
    image: "/paris-france-eiffel-tower-romantic.jpg",
    checkIn: "2025-03-15",
    checkOut: "2025-03-20",
    guests: 2,
    rooms: 1,
    status: "confirmed",
    bookingRef: "WL-2025-001",
    total: 1763,
    type: "upcoming",
  },
  {
    id: 2,
    destination: "Santorini Blue Dome Resort",
    location: "Santorini, Greece",
    image: "/santorini-white-blue.png",
    checkIn: "2025-06-10",
    checkOut: "2025-06-17",
    guests: 2,
    rooms: 1,
    status: "pending",
    bookingRef: "WL-2025-002",
    total: 2245,
    type: "upcoming",
  },
  {
    id: 3,
    destination: "Tokyo Modern Suites",
    location: "Tokyo, Japan",
    image: "/tokyo-japan-city-skyline-neon-lights.jpg",
    checkIn: "2024-12-01",
    checkOut: "2024-12-07",
    guests: 2,
    rooms: 1,
    status: "completed",
    bookingRef: "WL-2024-015",
    total: 1134,
    type: "past",
    rating: 5,
  },
  {
    id: 4,
    destination: "Bali Tropical Villa",
    location: "Ubud, Bali",
    image: "/bali-indonesia-rice-terraces-tropical.jpg",
    checkIn: "2024-09-15",
    checkOut: "2024-09-22",
    guests: 4,
    rooms: 2,
    status: "completed",
    bookingRef: "WL-2024-012",
    total: 1590,
    type: "past",
    rating: 4,
  },
  {
    id: 5,
    destination: "Dubai Marina Tower",
    location: "Dubai, UAE",
    image: "/dubai-uae-modern-skyline-luxury.jpg",
    checkIn: "2024-07-20",
    checkOut: "2024-07-25",
    guests: 2,
    rooms: 1,
    status: "cancelled",
    bookingRef: "WL-2024-008",
    total: 1645,
    type: "cancelled",
  },
]

export function BookingHistory() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("date-desc")
  const [activeTab, setActiveTab] = useState("all")

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.bookingRef.toLowerCase().includes(searchTerm.toLowerCase())

    if (activeTab === "all") return matchesSearch
    if (activeTab === "upcoming") return matchesSearch && booking.type === "upcoming"
    if (activeTab === "past") return matchesSearch && booking.type === "past"
    if (activeTab === "cancelled") return matchesSearch && booking.type === "cancelled"

    return matchesSearch
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "default"
      case "pending":
        return "secondary"
      case "completed":
        return "outline"
      case "cancelled":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">My Bookings</h1>
        <p className="text-muted-foreground">Manage your travel bookings and history</p>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search bookings..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">Newest First</SelectItem>
                <SelectItem value="date-asc">Oldest First</SelectItem>
                <SelectItem value="price-desc">Highest Price</SelectItem>
                <SelectItem value="price-asc">Lowest Price</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Booking Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Bookings</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4 mt-6">
          {filteredBookings.length === 0 ? (
            <Card>
              <CardContent className="pt-6 text-center">
                <p className="text-muted-foreground">No bookings found matching your criteria.</p>
              </CardContent>
            </Card>
          ) : (
            filteredBookings.map((booking) => (
              <Card key={booking.id}>
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <img
                      src={booking.image || "/placeholder.svg"}
                      alt={booking.destination}
                      className="w-full md:w-32 h-32 rounded-lg object-cover"
                    />

                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-lg">{booking.destination}</h3>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{booking.location}</span>
                          </div>
                        </div>
                        <Badge variant={getStatusColor(booking.status)}>{booking.status}</Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {formatDate(booking.checkIn)} - {formatDate(booking.checkOut)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4 text-muted-foreground" />
                          <span>
                            {booking.guests} guests • {booking.rooms} room
                          </span>
                        </div>
                        <div className="font-medium">Total: ${booking.total}</div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">Booking Ref: {booking.bookingRef}</div>

                        <div className="flex gap-2">
                          {booking.status === "completed" && !booking.rating && (
                            <Button variant="outline" size="sm">
                              <Star className="h-4 w-4 mr-1" />
                              Rate Stay
                            </Button>
                          )}

                          {booking.status === "completed" && booking.rating && (
                            <div className="flex items-center gap-1 text-sm">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span>Rated {booking.rating}/5</span>
                            </div>
                          )}

                          {booking.status === "confirmed" && (
                            <Button variant="outline" size="sm">
                              <RefreshCw className="h-4 w-4 mr-1" />
                              Modify
                            </Button>
                          )}

                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-1" />
                            Invoice
                          </Button>

                          <Button variant="outline" size="sm">
                            <MessageCircle className="h-4 w-4 mr-1" />
                            Support
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
