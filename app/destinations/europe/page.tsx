import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Calendar, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const europeDestinations = [
  {
    id: "santorini",
    name: "Santorini, Greece",
    image: "/santorini-white-blue.png",
    rating: 4.9,
    reviews: 2847,
    price: 299,
    duration: "5 days",
    description: "Stunning sunsets and white-washed buildings overlooking the Aegean Sea",
    highlights: ["Sunset Views", "Wine Tasting", "Historic Sites"],
    country: "Greece",
  },
  {
    id: "paris",
    name: "Paris, France",
    image: "/paris-eiffel-tower-romantic-city.jpg",
    rating: 4.6,
    reviews: 4156,
    price: 799,
    duration: "5 days",
    description: "The City of Light with iconic landmarks, world-class museums, and romantic charm",
    highlights: ["Eiffel Tower", "Louvre Museum", "Seine River Cruise"],
    country: "France",
  },
  {
    id: "iceland",
    name: "Reykjavik, Iceland",
    image: "/iceland-northern-lights-reykjavik.jpg",
    rating: 4.8,
    reviews: 987,
    price: 1099,
    duration: "6 days",
    description: "Land of fire and ice with stunning natural phenomena and unique landscapes",
    highlights: ["Northern Lights", "Blue Lagoon", "Glacier Tours"],
    country: "Iceland",
  },
  {
    id: "rome",
    name: "Rome, Italy",
    image: "/rome-colosseum-ancient-architecture.jpg",
    rating: 4.7,
    reviews: 3245,
    price: 649,
    duration: "4 days",
    description: "The Eternal City with ancient ruins, Renaissance art, and incredible cuisine",
    highlights: ["Colosseum", "Vatican City", "Roman Forum"],
    country: "Italy",
  },
  {
    id: "barcelona",
    name: "Barcelona, Spain",
    image: "/barcelona-sagrada-familia-gaudi-architecture.jpg",
    rating: 4.5,
    reviews: 2156,
    price: 549,
    duration: "4 days",
    description: "Vibrant city with unique architecture, beautiful beaches, and rich culture",
    highlights: ["Sagrada Familia", "Park Güell", "Gothic Quarter"],
    country: "Spain",
  },
  {
    id: "amsterdam",
    name: "Amsterdam, Netherlands",
    image: "/amsterdam-canals-tulips-bicycles.jpg",
    rating: 4.4,
    reviews: 1876,
    price: 699,
    duration: "3 days",
    description: "Charming canal city with world-class museums and vibrant nightlife",
    highlights: ["Canal Cruises", "Van Gogh Museum", "Tulip Gardens"],
    country: "Netherlands",
  },
]

export default function EuropeDestinationsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600/10 to-purple-600/10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-primary" />
              <Badge variant="secondary" className="text-sm">
                Europe
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Discover Europe</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              From ancient ruins to modern marvels, explore Europe's rich history, diverse cultures, and stunning
              landscapes
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">European Destinations</h2>
            <p className="text-muted-foreground">{europeDestinations.length} destinations available</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {europeDestinations.map((destination) => (
              <Card key={destination.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-black">
                      {destination.country}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">${destination.price}</Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                      {destination.name}
                    </h3>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{destination.rating}</span>
                      <span className="text-sm text-muted-foreground">({destination.reviews})</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 text-sm">{destination.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {destination.highlights.map((highlight) => (
                      <Badge key={highlight} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {destination.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {destination.reviews} reviews
                      </div>
                    </div>
                    <Button asChild>
                      <Link href={`/destinations/${destination.id}`}>View Details</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
