"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, MapPin, Wifi, Utensils, Waves, Heart } from "lucide-react"
import Link from "next/link"

const searchResults = [
  {
    id: 1,
    name: "Le Grand Hotel Paris",
    location: "Champs-Élysées, Paris",
    image: "/paris-france-eiffel-tower-romantic.jpg",
    price: 299,
    originalPrice: 399,
    rating: 4.8,
    reviews: 1247,
    category: "Luxury Hotel",
    amenities: ["Free WiFi", "Restaurant", "Spa", "Gym"],
    description: "Elegant 5-star hotel in the heart of Paris with stunning city views",
    discount: 25,
  },
  {
    id: 2,
    name: "Santorini Blue Dome Resort",
    location: "Oia, Santorini",
    image: "/santorini-white-blue.png",
    price: 449,
    originalPrice: null,
    rating: 4.9,
    reviews: 892,
    category: "Resort",
    amenities: ["Pool", "Beach Access", "Restaurant", "Spa"],
    description: "Iconic white and blue architecture with breathtaking sunset views",
    discount: null,
  },
  {
    id: 3,
    name: "Tokyo Modern Suites",
    location: "Shibuya, Tokyo",
    image: "/tokyo-japan-city-skyline-neon-lights.jpg",
    price: 189,
    originalPrice: 249,
    rating: 4.7,
    reviews: 2156,
    category: "Apartment",
    amenities: ["Free WiFi", "Kitchen", "Gym", "City View"],
    description: "Contemporary suites in the vibrant heart of Tokyo",
    discount: 24,
  },
  {
    id: 4,
    name: "Bali Tropical Villa",
    location: "Ubud, Bali",
    image: "/bali-indonesia-rice-terraces-tropical.jpg",
    price: 159,
    originalPrice: null,
    rating: 4.6,
    reviews: 743,
    category: "Villa",
    amenities: ["Pool", "Garden", "Kitchen", "Spa"],
    description: "Private villa surrounded by lush rice terraces and tropical gardens",
    discount: null,
  },
  {
    id: 5,
    name: "Dubai Marina Tower",
    location: "Dubai Marina, Dubai",
    image: "/dubai-uae-modern-skyline-luxury.jpg",
    price: 329,
    originalPrice: 429,
    rating: 4.5,
    reviews: 1654,
    category: "Luxury Apartment",
    amenities: ["Pool", "Gym", "Beach Access", "Concierge"],
    description: "Ultra-modern apartment with panoramic marina and sea views",
    discount: 23,
  },
  {
    id: 6,
    name: "Machu Picchu Lodge",
    location: "Aguas Calientes, Peru",
    image: "/machu-picchu-ruins.png",
    price: 199,
    originalPrice: null,
    rating: 4.4,
    reviews: 567,
    category: "Lodge",
    amenities: ["Restaurant", "Garden", "Tour Desk", "Mountain View"],
    description: "Authentic lodge experience near the ancient wonder of Machu Picchu",
    discount: null,
  },
]

const amenityIcons = {
  "Free WiFi": Wifi,
  Restaurant: Utensils,
  Pool: Waves,
  "Beach Access": Waves,
  Spa: Star,
  Gym: Star,
  Kitchen: Utensils,
  "City View": MapPin,
  Garden: Star,
  "Tour Desk": MapPin,
  "Mountain View": MapPin,
  Concierge: Star,
}

export function SearchResults() {
  const [sortBy, setSortBy] = useState("recommended")
  const [favorites, setFavorites] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  return (
    <div className="space-y-6">
      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Paris, France</h1>
          <p className="text-muted-foreground">
            {searchResults.length} properties found • Mar 15 - Mar 20, 2025 • 2 guests
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recommended">Recommended</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="reviews">Most Reviews</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Grid */}
      <div className="space-y-4">
        {searchResults.map((result) => (
          <Card key={result.id} className="overflow-hidden hover:shadow-lg transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
              {/* Image */}
              <div className="relative md:col-span-1">
                <img
                  src={result.image || "/placeholder.svg"}
                  alt={result.name}
                  className="w-full h-48 md:h-full object-cover"
                />
                {result.discount && (
                  <Badge className="absolute top-3 left-3 bg-destructive text-destructive-foreground">
                    -{result.discount}%
                  </Badge>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-3 right-3 bg-background/80 hover:bg-background"
                  onClick={() => toggleFavorite(result.id)}
                >
                  <Heart
                    className={`h-4 w-4 ${
                      favorites.includes(result.id) ? "fill-red-500 text-red-500" : "text-muted-foreground"
                    }`}
                  />
                </Button>
              </div>

              {/* Content */}
              <CardContent className="md:col-span-2 p-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="secondary">{result.category}</Badge>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{result.rating}</span>
                          <span className="text-sm text-muted-foreground">({result.reviews} reviews)</span>
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold">{result.name}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{result.location}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">{result.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {result.amenities.slice(0, 4).map((amenity) => {
                      const IconComponent = amenityIcons[amenity as keyof typeof amenityIcons] || Star
                      return (
                        <div key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground">
                          <IconComponent className="h-3 w-3" />
                          <span>{amenity}</span>
                        </div>
                      )
                    })}
                    {result.amenities.length > 4 && (
                      <span className="text-xs text-muted-foreground">+{result.amenities.length - 4} more</span>
                    )}
                  </div>
                </div>

                <div className="flex items-end justify-between mt-4">
                  <div className="text-right">
                    {result.originalPrice && (
                      <div className="text-sm text-muted-foreground line-through">${result.originalPrice}</div>
                    )}
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-primary">${result.price}</span>
                      <span className="text-sm text-muted-foreground">per night</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" asChild>
                      <Link href={`/destinations/${result.id}`}>View Details</Link>
                    </Button>
                    <Button asChild>
                      <Link href={`/booking/${result.id}`}>Book Now</Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-6">
        <Button variant="outline" size="lg">
          Load More Results
        </Button>
      </div>
    </div>
  )
}
