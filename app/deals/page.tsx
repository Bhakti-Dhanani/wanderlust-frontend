import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Clock, Percent, Calendar, MapPin } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const deals = [
  {
    id: "early-bird-bali",
    name: "Early Bird Bali Getaway",
    location: "Bali, Indonesia",
    image: "/bali-tropical-paradise-rice-terraces.jpg",
    originalPrice: 899,
    salePrice: 599,
    discount: 33,
    rating: 4.7,
    reviews: 1923,
    duration: "6 days",
    validUntil: "2024-12-31",
    category: "Early Bird",
    description: "Tropical paradise with ancient temples, lush rice terraces, and pristine beaches",
    highlights: ["Beach Resorts", "Temple Tours", "Spa Treatments", "Airport Transfer"],
  },
  {
    id: "last-minute-paris",
    name: "Last Minute Paris Escape",
    location: "Paris, France",
    image: "/paris-eiffel-tower-romantic-city.jpg",
    originalPrice: 799,
    salePrice: 549,
    discount: 31,
    rating: 4.6,
    reviews: 4156,
    duration: "4 days",
    validUntil: "2024-11-15",
    category: "Last Minute",
    description: "The City of Light with iconic landmarks, world-class museums, and romantic charm",
    highlights: ["Eiffel Tower", "Louvre Museum", "Seine River Cruise", "City Center Hotel"],
  },
  {
    id: "group-discount-iceland",
    name: "Group Adventure Iceland",
    location: "Reykjavik, Iceland",
    image: "/iceland-northern-lights-reykjavik.jpg",
    originalPrice: 1299,
    salePrice: 999,
    discount: 23,
    rating: 4.8,
    reviews: 987,
    duration: "7 days",
    validUntil: "2024-12-20",
    category: "Group Deal",
    description: "Land of fire and ice with stunning natural phenomena and unique landscapes",
    highlights: ["Northern Lights", "Blue Lagoon", "Glacier Tours", "Group of 6+ people"],
  },
  {
    id: "flash-sale-tokyo",
    name: "Flash Sale Tokyo Experience",
    location: "Tokyo, Japan",
    image: "/tokyo-japan-city-skyline-neon-lights.jpg",
    originalPrice: 1199,
    salePrice: 799,
    discount: 33,
    rating: 4.8,
    reviews: 3521,
    duration: "5 days",
    validUntil: "2024-11-10",
    category: "Flash Sale",
    description: "Modern metropolis blending traditional culture with cutting-edge technology",
    highlights: ["Cultural Sites", "Street Food", "Shopping", "JR Pass Included"],
  },
  {
    id: "weekend-special-santorini",
    name: "Weekend Special Santorini",
    location: "Santorini, Greece",
    image: "/santorini-white-blue.png",
    originalPrice: 699,
    salePrice: 499,
    discount: 29,
    rating: 4.9,
    reviews: 2847,
    duration: "3 days",
    validUntil: "2024-11-30",
    category: "Weekend Deal",
    description: "Stunning sunsets and white-washed buildings overlooking the Aegean Sea",
    highlights: ["Sunset Views", "Wine Tasting", "Historic Sites", "Luxury Hotel"],
  },
  {
    id: "seasonal-maldives",
    name: "Seasonal Maldives Luxury",
    location: "Maldives",
    image: "/maldives-overwater-bungalows-crystal-clear-water.jpg",
    originalPrice: 1899,
    salePrice: 1399,
    discount: 26,
    rating: 4.9,
    reviews: 1654,
    duration: "5 days",
    validUntil: "2024-12-15",
    category: "Seasonal",
    description: "Luxury overwater bungalows in crystal-clear turquoise waters",
    highlights: ["Overwater Villas", "Snorkeling", "Spa Resorts", "All Inclusive"],
  },
]

const dealCategories = [
  "All Deals",
  "Flash Sale",
  "Early Bird",
  "Last Minute",
  "Group Deal",
  "Weekend Deal",
  "Seasonal",
]

export default function DealsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-600/10 to-orange-600/10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Percent className="h-6 w-6 text-primary" />
              <Badge variant="secondary" className="text-sm bg-red-100 text-red-800">
                Limited Time
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Amazing Travel Deals</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Save big on your next adventure with our exclusive deals and limited-time offers
            </p>
          </div>
        </div>
      </section>

      {/* Deal Categories */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {dealCategories.map((category) => (
              <Button key={category} variant="outline" size="sm">
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Deals Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Hot Deals</h2>
            <p className="text-muted-foreground">{deals.length} deals available</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals.map((deal) => (
              <Card key={deal.id} className="group hover:shadow-lg transition-shadow overflow-hidden relative">
                {/* Discount Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <Badge className="bg-red-500 text-white font-bold">-{deal.discount}%</Badge>
                </div>

                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={deal.image || "/placeholder.svg"}
                    alt={deal.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-black">
                      {deal.category}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors mb-1">
                        {deal.name}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {deal.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{deal.rating}</span>
                      <span className="text-sm text-muted-foreground">({deal.reviews})</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 text-sm">{deal.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {deal.highlights.slice(0, 3).map((highlight) => (
                      <Badge key={highlight} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>

                  {/* Pricing */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-2xl font-bold text-primary">${deal.salePrice}</span>
                    <span className="text-lg text-muted-foreground line-through">${deal.originalPrice}</span>
                    <Badge variant="destructive" className="text-xs">
                      Save ${deal.originalPrice - deal.salePrice}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {deal.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Valid until {new Date(deal.validUntil).toLocaleDateString()}
                    </div>
                  </div>

                  <Button className="w-full" asChild>
                    <Link href={`/booking/${deal.id}`}>Book This Deal</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Don't Miss Out!</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            These exclusive deals won't last long. Book now and save on your dream vacation.
          </p>
          <Button size="lg" className="px-8">
            View All Deals
          </Button>
        </div>
      </section>
    </div>
  )
}
