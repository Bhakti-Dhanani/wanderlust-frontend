import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const recentBookings = [
  {
    id: "BK001",
    customer: "John Doe",
    destination: "Santorini, Greece",
    amount: "$2,450",
    status: "Confirmed",
    date: "2024-03-15",
  },
  {
    id: "BK002",
    customer: "Jane Smith",
    destination: "Tokyo, Japan",
    amount: "$1,890",
    status: "Pending",
    date: "2024-03-14",
  },
  {
    id: "BK003",
    customer: "Mike Johnson",
    destination: "Bali, Indonesia",
    amount: "$3,200",
    status: "Confirmed",
    date: "2024-03-13",
  },
]

export function RecentBookings() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Bookings</CardTitle>
          <Button variant="outline" size="sm">
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentBookings.map((booking) => (
            <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">{booking.customer}</h4>
                <p className="text-sm text-gray-500">{booking.destination}</p>
                <p className="text-xs text-gray-400">{booking.date}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{booking.amount}</p>
                <Badge variant={booking.status === "Confirmed" ? "default" : "secondary"}>{booking.status}</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
