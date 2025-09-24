"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, MapPin, Star, Calendar, TrendingDown, TrendingUp, Search, Share, Trash2 } from "lucide-react"
import Link from "next/link"

// Mock wishlist data
const wishlistItems = [
  {
    id: 1,
    destination: "Santorini Blue Dome Resort",
    location: "Santorini, Greece",
    image: "/santorini-white-blue.png",
    currentPrice: 449,
    originalPrice: 549,
    priceChange: -18,
    rating: 4.9,
    reviews: 892,
    category: "Resort",
    addedDate: "2025-01-15",
    availability: "available",
  },
  {
    id: 2,
    destination: "Tokyo Modern Suites",
    location: "Tokyo, Japan",
    image: "/tokyo-japan-city-skyline-neon-lights.jpg",
    currentPrice: 189,
    originalPrice: 189,
    priceChange: 0,
    rating: 4.7,
    reviews: 2156,
    category: "Apartment",
    addedDate: "2025-01-10",
    availability: "limited",
  },
  {
    id: 3,
    destination: "Bali Tropical Villa",
    location: "Ubud, Bali",
    image: "/bali-indonesia-rice-terraces-tropical.jpg",
    currentPrice: 179,
    originalPrice: 159,
    priceChange: 12,
    rating: 4.6,
    reviews: 743,
    category: "Villa",
    addedDate: "2025-01-05",
    availability: "available",
  },
  {
    id: 4,
    destination: "Dubai Marina Tower",
    location: "Dubai, UAE",
    image: "/dubai-uae-modern-skyline-luxury.jpg",
    currentPrice: 329,
    originalPrice: 429,
    priceChange: -23,
    rating: 4.5,
    reviews: 1654,
    category: "Luxury Apartment",
    addedDate: "2024-12-28",
    availability: "available",
  },
  {
    id: 5,
    destination: "Machu Picchu Lodge",
    location: "Aguas Calientes, Peru",
    image: "/machu-picchu-ruins.png",
    currentPrice: 199,
    originalPrice: 199,
    priceChange: 0,
    rating: 4.4,
    reviews: 567,
    category: "Lodge",
    addedDate: "2024-12-20",
    availability: "unavailable",
  },
]

export function Wishlist() {
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState("date-desc")
  const [filterBy, setFilterBy] = useState("all")

  const filteredItems = wishlistItems.filter((item) => {
    const matchesSearch =
      item.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase())

    if (filterBy === "all") return matchesSearch
    if (filterBy === "price-drop") return matchesSearch && item.priceChange < 0
    if (filterBy === "available") return matchesSearch && item.availability === "available"
    if (filterBy === "unavailable") return matchesSearch && item.availability === "unavailable"

    return matchesSearch
  })

  const removeFromWishlist = (id: number) => {
    console.log("Remove from wishlist:", id)
    // Handle removal logic
  }

  const shareWishlist = () => {
    console.log("Share wishlist")
    // Handle sharing logic
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case "available":
        return "default"
      case "limited":
        return "secondary"
      case "unavailable":
        return "destructive"
      default:
        return "secondary"
    }
  }

  const getPriceChangeIcon = (change: number) => {
    if (change < 0) return <TrendingDown className="h-4 w-4 text-green-600" />
    if (change > 0) return <TrendingUp className="h-4 w-4 text-red-600" />
    return null
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
          <p className="text-muted-foreground">
            {wishlistItems.length} saved destinations • Track prices and availability
          </p>
        </div>
        <Button variant="outline" onClick={shareWishlist}>
          <Share className="h-4 w-4 mr-2" />
          Share Wishlist
        </Button>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search saved destinations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterBy} onValueChange={setFilterBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Items</SelectItem>
                <SelectItem value="price-drop">Price Drops</SelectItem>
                <SelectItem value="available">Available</SelectItem>
                <SelectItem value="unavailable">Unavailable</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date-desc">Recently Added</SelectItem>
                <SelectItem value="date-asc">Oldest First</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Wishlist Items */}
      <div className="space-y-4">
        {filteredItems.length === 0 ? (
          <Card>
            <CardContent className="pt-6 text-center py-12">
              <Heart className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">No saved destinations found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm ? "Try adjusting your search criteria" : "Start exploring and save your favorite places"}
              </p>
              <Button asChild>
                <Link href="/search">Explore Destinations</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.destination}
                      className="w-full md:w-48 h-32 rounded-lg object-cover"
                    />
                    <Badge variant={getAvailabilityColor(item.availability)} className="absolute top-2 left-2">
                      {item.availability}
                    </Badge>
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">{item.destination}</h3>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{item.location}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary">{item.category}</Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm">{item.rating}</span>
                            <span className="text-sm text-muted-foreground">({item.reviews})</span>
                          </div>
                        </div>
                      </div>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromWishlist(item.id)}
                        className="text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>Added {formatDate(item.addedDate)}</span>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          {item.priceChange !== 0 && (
                            <div className="flex items-center gap-1 text-sm">
                              {getPriceChangeIcon(item.priceChange)}
                              <span className={item.priceChange < 0 ? "text-green-600" : "text-red-600"}>
                                {item.priceChange > 0 ? "+" : ""}
                                {item.priceChange}%
                              </span>
                            </div>
                          )}
                          <div className="flex items-baseline gap-1">
                            <span className="text-xl font-bold text-primary">${item.currentPrice}</span>
                            <span className="text-sm text-muted-foreground">per night</span>
                          </div>
                          {item.originalPrice !== item.currentPrice && (
                            <div className="text-sm text-muted-foreground line-through">${item.originalPrice}</div>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link href={`/destinations/${item.id}`}>View Details</Link>
                          </Button>
                          {item.availability === "available" && (
                            <Button size="sm" asChild>
                              <Link href={`/booking/${item.id}`}>Book Now</Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
