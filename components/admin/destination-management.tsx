"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, MoreHorizontal, Plus, MapPin } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const destinations = [
  {
    id: 1,
    name: "Santorini, Greece",
    category: "Beach",
    price: "$245/night",
    rating: 4.8,
    bookings: 156,
    status: "Active",
    image: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 2,
    name: "Tokyo, Japan",
    category: "City",
    price: "$189/night",
    rating: 4.9,
    bookings: 203,
    status: "Active",
    image: "/placeholder.svg?height=80&width=80",
  },
  {
    id: 3,
    name: "Bali, Indonesia",
    category: "Tropical",
    price: "$160/night",
    rating: 4.7,
    bookings: 89,
    status: "Draft",
    image: "/placeholder.svg?height=80&width=80",
  },
]

export function DestinationManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Destinations</CardTitle>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Destination
          </Button>
        </div>
        <div className="flex items-center space-x-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination) => (
            <Card key={destination.id}>
              <CardContent className="p-4">
                <div className="flex items-start space-x-4">
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-medium">{destination.name}</h3>
                        <p className="text-sm text-gray-500 flex items-center mt-1">
                          <MapPin className="h-3 w-3 mr-1" />
                          {destination.category}
                        </p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Duplicate</DropdownMenuItem>
                          <DropdownMenuItem>Archive</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <div className="mt-3 space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{destination.price}</span>
                        <Badge variant={destination.status === "Active" ? "default" : "secondary"}>
                          {destination.status}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>★ {destination.rating}</span>
                        <span>{destination.bookings} bookings</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
