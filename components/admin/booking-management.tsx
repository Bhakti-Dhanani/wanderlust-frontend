"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Filter, MoreHorizontal, Download } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const bookings = [
  {
    id: "BK001",
    customer: "John Doe",
    destination: "Santorini, Greece",
    checkIn: "2024-06-15",
    checkOut: "2024-06-22",
    guests: 2,
    amount: "$2,450",
    status: "Confirmed",
  },
  {
    id: "BK002",
    customer: "Jane Smith",
    destination: "Tokyo, Japan",
    checkIn: "2024-07-10",
    checkOut: "2024-07-17",
    guests: 1,
    amount: "$1,890",
    status: "Pending",
  },
  {
    id: "BK003",
    customer: "Mike Johnson",
    destination: "Bali, Indonesia",
    checkIn: "2024-05-20",
    checkOut: "2024-05-27",
    guests: 4,
    amount: "$3,200",
    status: "Cancelled",
  },
]

export function BookingManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed":
        return "default"
      case "Pending":
        return "secondary"
      case "Cancelled":
        return "destructive"
      default:
        return "secondary"
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Bookings</CardTitle>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
        <div className="flex items-center space-x-4 mt-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search bookings..."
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
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left p-4">Booking ID</th>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Destination</th>
                <th className="text-left p-4">Dates</th>
                <th className="text-left p-4">Guests</th>
                <th className="text-left p-4">Amount</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b">
                  <td className="p-4 font-medium">{booking.id}</td>
                  <td className="p-4">{booking.customer}</td>
                  <td className="p-4">{booking.destination}</td>
                  <td className="p-4">
                    <div className="text-sm">
                      <div>{booking.checkIn}</div>
                      <div className="text-gray-500">to {booking.checkOut}</div>
                    </div>
                  </td>
                  <td className="p-4">{booking.guests}</td>
                  <td className="p-4 font-medium">{booking.amount}</td>
                  <td className="p-4">
                    <Badge variant={getStatusColor(booking.status)}>{booking.status}</Badge>
                  </td>
                  <td className="p-4">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Booking</DropdownMenuItem>
                        <DropdownMenuItem>Cancel Booking</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
