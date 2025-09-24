import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Users, Calendar, Search, Filter } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const popularDestinations = [
  {
    id: "santorini",
    name: "Santorini, Greece",
    image: "/santorini-white-blue.png",
    rating: 4.9,
    reviews: 2847,
    price: 299,
    duration: "5 days",
    category: "Europe",
    description: "Stunning sunsets and white-washed buildings overlooking the Aegean Sea",
    highlights: ["Sunset Views", "Wine Tasting", "Historic Sites"],
  },
  {
    id: "tokyo",
    name: "Tokyo, Japan",
    image: "/tokyo-japan-city-skyline-neon-lights.jpg",
    rating: 4.8,
    reviews: 3521,
    price: 899,
    duration: "7 days",
    category: "Asia",
    description: "Modern metropolis blending traditional culture with cutting-edge technology",
    highlights: ["Cultural Sites", "Street Food", "Shopping"],
  },
  {
    id: "bali",
    name: "Bali, Indonesia",
    image: "/bali-tropical-paradise-rice-terraces.jpg",
    rating: 4.7,
    reviews: 1923,
    price: 599,
    duration: "6 days",
    category: "Asia",
    description: "Tropical paradise with ancient temples, lush rice terraces, and pristine beaches",
    highlights: ["Beach Resorts", "Temple Tours", "Spa Treatments"],
  },
  {
    id: "paris",
    name: "Paris, France",
    image: "/paris-eiffel-tower-romantic-city.jpg",
    rating: 4.6,
    reviews: 4156,
    price: 799,
    duration: "5 days",
    category: "Europe",
    description: "The City of Light with iconic landmarks, world-class museums, and romantic charm",
    highlights: ["Eiffel Tower", "Louvre Museum", "Seine River Cruise"],
  },
  {
    id: "maldives",
    name: "Maldives",
    image: "/maldives-overwater-bungalows-crystal-clear-water.jpg",
    rating: 4.9,
    reviews: 1654,
    price: 1299,
    duration: "4 days",
    category: "Asia",
    description: "Luxury overwater bungalows in crystal-clear turquoise waters",
    highlights: ["Overwater Villas", "Snorkeling", "Spa Resorts"],
  },
  {
    id: "iceland",
    name: "Reykjavik, Iceland",
    image: "/iceland-northern-lights-reykjavik.jpg",
    rating: 4.8,
    reviews: 987,
    price: 1099,
    duration: "6 days",
    category: "Europe",
    description: "Land of fire and ice with stunning natural phenomena and unique landscapes",
    highlights: ["Northern Lights", "Blue Lagoon", "Glacier Tours"],
  },
]

export default function DestinationsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/10 to-secondary/10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Discover Amazing Destinations</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Explore the world's most beautiful places and create unforgettable memories
            </p>

            {/* Search and Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search destinations..." className="pl-10 h-12" />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48 h-12">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by region" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regions</SelectItem>
                  <SelectItem value="europe">Europe</SelectItem>
                  <SelectItem value="asia">Asia</SelectItem>
                  <SelectItem value="americas">Americas</SelectItem>
                  <SelectItem value="africa">Africa</SelectItem>
                  <SelectItem value="oceania">Oceania</SelectItem>
                </SelectContent>
              </Select>
              <Button size="lg" className="h-12 px-8">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Popular Destinations</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                Europe
              </Button>
              <Button variant="outline" size="sm">
                Asia
              </Button>
              <Button variant="outline" size="sm">
                Americas
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularDestinations.map((destination) => (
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
                      {destination.category}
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

      {/* Regional Highlights */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Explore by Region</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="group hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/europe-historic-architecture.jpg"
                  alt="Europe"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-2xl font-bold mb-2">Europe</h3>
                    <p className="text-sm opacity-90">Historic cities and stunning landscapes</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">
                  Discover centuries of history, world-class museums, and breathtaking architecture across Europe's most
                  iconic destinations.
                </p>
                <Button asChild className="w-full">
                  <Link href="/destinations/europe">Explore Europe</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-shadow">
              <div className="relative h-48 overflow-hidden">
                <Image
                  src="/asia-temples-culture.jpg"
                  alt="Asia"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-2xl font-bold mb-2">Asia</h3>
                    <p className="text-sm opacity-90">Rich culture and exotic adventures</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">
                  Experience diverse cultures, ancient traditions, and modern marvels across Asia's most fascinating
                  countries.
                </p>
                <Button asChild className="w-full">
                  <Link href="/destinations/asia">Explore Asia</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
