"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Calendar, MapPin, Star, TrendingUp, Plane, Clock, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

// Mock data
const stats = {
  totalBookings: 12,
  upcomingTrips: 2,
  completedTrips: 8,
  savedDestinations: 15,
  totalSpent: 8450,
  loyaltyPoints: 2340,
  nextLevelPoints: 3000,
}

const upcomingBookings = [
  {
    id: 1,
    destination: "Le Grand Hotel Paris",
    location: "Paris, France",
    image: "/paris-france-eiffel-tower-romantic.jpg",
    checkIn: "Mar 15, 2025",
    checkOut: "Mar 20, 2025",
    status: "confirmed",
    bookingRef: "WL-2025-001",
  },
  {
    id: 2,
    destination: "Santorini Blue Dome Resort",
    location: "Santorini, Greece",
    image: "/santorini-white-blue.png",
    checkIn: "Jun 10, 2025",
    checkOut: "Jun 17, 2025",
    status: "pending",
    bookingRef: "WL-2025-002",
  },
]

const recentActivity = [
  {
    id: 1,
    type: "booking",
    title: "Booking confirmed for Le Grand Hotel Paris",
    time: "2 hours ago",
    icon: CheckCircle,
    color: "text-green-600",
  },
  {
    id: 2,
    type: "wishlist",
    title: "Added Tokyo Modern Suites to wishlist",
    time: "1 day ago",
    icon: Star,
    color: "text-yellow-600",
  },
  {
    id: 3,
    type: "review",
    title: "Left a review for Bali Tropical Villa",
    time: "3 days ago",
    icon: Star,
    color: "text-blue-600",
  },
  {
    id: 4,
    type: "alert",
    title: "Price drop alert for Dubai Marina Tower",
    time: "1 week ago",
    icon: AlertCircle,
    color: "text-orange-600",
  },
]

export function DashboardOverview() {
  const loyaltyProgress = (stats.loyaltyPoints / stats.nextLevelPoints) * 100

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold">Welcome back, Sarah!</h1>
        <p className="text-muted-foreground">Here's what's happening with your travels</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Bookings</p>
                <p className="text-2xl font-bold">{stats.totalBookings}</p>
              </div>
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Upcoming Trips</p>
                <p className="text-2xl font-bold">{stats.upcomingTrips}</p>
              </div>
              <Plane className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Saved Places</p>
                <p className="text-2xl font-bold">{stats.savedDestinations}</p>
              </div>
              <Star className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Spent</p>
                <p className="text-2xl font-bold">${stats.totalSpent.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Bookings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Upcoming Bookings</span>
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/bookings">View All</Link>
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingBookings.map((booking) => (
              <div key={booking.id} className="flex gap-3 p-3 border rounded-lg">
                <img
                  src={booking.image || "/placeholder.svg"}
                  alt={booking.destination}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-medium text-sm">{booking.destination}</h4>
                    <Badge variant={booking.status === "confirmed" ? "default" : "secondary"}>{booking.status}</Badge>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                    <MapPin className="h-3 w-3" />
                    <span>{booking.location}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {booking.checkIn} - {booking.checkOut}
                  </p>
                  <p className="text-xs text-muted-foreground">Ref: {booking.bookingRef}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Loyalty Status */}
        <Card>
          <CardHeader>
            <CardTitle>Loyalty Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Gold Member</p>
                <p className="text-sm text-muted-foreground">{stats.loyaltyPoints} points earned</p>
              </div>
              <Badge variant="secondary">Gold</Badge>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress to Platinum</span>
                <span>{stats.nextLevelPoints - stats.loyaltyPoints} points to go</span>
              </div>
              <Progress value={loyaltyProgress} className="h-2" />
            </div>

            <div className="space-y-2 text-sm">
              <h4 className="font-medium">Gold Benefits:</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Priority customer support</li>
                <li>• 10% bonus on bookings</li>
                <li>• Free room upgrades (subject to availability)</li>
                <li>• Late checkout</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivity.map((activity) => {
              const IconComponent = activity.icon
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div className={`p-2 rounded-full bg-muted ${activity.color}`}>
                    <IconComponent className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{activity.time}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
