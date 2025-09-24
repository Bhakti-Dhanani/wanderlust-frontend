import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin } from "lucide-react"

const destinations = [
  {
    id: "santorini-villa",
    name: "Santorini, Greece",
    image: "/santorini-white-blue.png",
    price: "$299",
    rating: 4.8,
    reviews: 1247,
    category: "Island Paradise",
    description: "Stunning sunsets and iconic white architecture",
  },
  {
    id: "tokyo-experience",
    name: "Tokyo, Japan",
    image: "/tokyo-japan-city-skyline-neon-lights.jpg",
    price: "$399",
    rating: 4.9,
    reviews: 2156,
    category: "Cultural Experience",
    description: "Modern metropolis meets ancient traditions",
  },
  {
    id: "bali-resort",
    name: "Bali, Indonesia",
    image: "/bali-indonesia-rice-terraces-tropical.jpg",
    price: "$249",
    rating: 4.7,
    reviews: 1893,
    category: "Tropical Escape",
    description: "Lush landscapes and spiritual serenity",
  },
  {
    id: "paris-hotel",
    name: "Paris, France",
    image: "/paris-france-eiffel-tower-romantic.jpg",
    price: "$449",
    rating: 4.6,
    reviews: 3421,
    category: "Romantic Getaway",
    description: "The city of love and timeless elegance",
  },
  {
    id: "machu-picchu",
    name: "Machu Picchu, Peru",
    image: "/machu-picchu-ruins.png",
    price: "$599",
    rating: 4.9,
    reviews: 987,
    category: "Adventure",
    description: "Ancient wonder in the clouds",
  },
  {
    id: "maldives-resort",
    name: "Dubai, UAE",
    image: "/dubai-uae-modern-skyline-luxury.jpg",
    price: "$549",
    rating: 4.5,
    reviews: 1654,
    category: "Luxury Experience",
    description: "Futuristic city of endless possibilities",
  },
]

export function FeaturedDestinations() {
  return (
    <section className="py-8 md:py-16">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">Featured Destinations</h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our handpicked selection of the world's most incredible destinations
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {destinations.map((destination) => (
            <Card
              key={destination.id}
              className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <Link href={`/destinations/${destination.id}`}>
                <div className="relative overflow-hidden">
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-full h-40 md:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-3 left-3 bg-background/90 text-foreground text-xs">
                    {destination.category}
                  </Badge>
                  <div className="absolute top-3 right-3 bg-background/90 rounded-full px-2 py-1 flex items-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-medium">{destination.rating}</span>
                  </div>
                </div>

                <CardContent className="p-3 md:p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-base md:text-lg">{destination.name}</h3>
                      <span className="text-base md:text-lg font-bold text-primary">{destination.price}</span>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2">{destination.description}</p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span className="hidden sm:inline">{destination.reviews} reviews</span>
                        <span className="sm:hidden">{destination.reviews}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">per person</span>
                    </div>
                  </div>
                </CardContent>
              </Link>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8 md:mt-12">
          <Button asChild size="lg" variant="outline">
            <Link href="/destinations">View All Destinations</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
