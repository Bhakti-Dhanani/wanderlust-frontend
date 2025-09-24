"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Star, MapPin, Share, Heart, Camera, ChevronLeft, ChevronRight } from "lucide-react"

interface DestinationHeroProps {
  destinationId: string
}

const destinationsData: Record<string, any> = {
  santorini: {
    name: "Santorini, Greece",
    location: "Cyclades Islands, Greece",
    category: "Island Destination",
    rating: 4.9,
    reviews: 2847,
    images: ["/santorini-white-blue.png", "/greece-santorini-sunset-oia.jpg", "/greece-santorini-blue-domes.jpg"],
    description: "Stunning sunsets and white-washed buildings overlooking the Aegean Sea",
    highlights: ["Sunset Views", "Wine Tasting", "Historic Sites"],
    bestTime: "April to October",
    climate: "Mediterranean",
  },
  tokyo: {
    name: "Tokyo, Japan",
    location: "Kanto Region, Japan",
    category: "Metropolitan City",
    rating: 4.8,
    reviews: 3521,
    images: [
      "/tokyo-japan-city-skyline-neon-lights.jpg",
      "/tokyo-shibuya-crossing.jpg",
      "/tokyo-traditional-temple.jpg",
    ],
    description: "Modern metropolis blending traditional culture with cutting-edge technology",
    highlights: ["Cultural Sites", "Street Food", "Shopping"],
    bestTime: "March to May, September to November",
    climate: "Humid subtropical",
  },
  bali: {
    name: "Bali, Indonesia",
    location: "Lesser Sunda Islands, Indonesia",
    category: "Tropical Island",
    rating: 4.7,
    reviews: 1923,
    images: ["/bali-tropical-paradise-rice-terraces.jpg", "/bali-temple-traditional.jpg", "/bali-beach-sunset.jpg"],
    description: "Tropical paradise with ancient temples, lush rice terraces, and pristine beaches",
    highlights: ["Beach Resorts", "Temple Tours", "Spa Treatments"],
    bestTime: "April to October",
    climate: "Tropical",
  },
  paris: {
    name: "Paris, France",
    location: "Île-de-France, France",
    category: "Historic City",
    rating: 4.6,
    reviews: 4156,
    images: ["/paris-eiffel-tower-romantic-city.jpg", "/paris-louvre-museum.jpg", "/paris-seine-river.jpg"],
    description: "The City of Light with iconic landmarks, world-class museums, and romantic charm",
    highlights: ["Eiffel Tower", "Louvre Museum", "Seine River Cruise"],
    bestTime: "April to June, September to October",
    climate: "Oceanic",
  },
  maldives: {
    name: "Maldives",
    location: "Indian Ocean",
    category: "Tropical Paradise",
    rating: 4.9,
    reviews: 1654,
    images: [
      "/maldives-overwater-bungalows-crystal-clear-water.jpg",
      "/maldives-coral-reef.jpg",
      "/maldives-beach-paradise.jpg",
    ],
    description: "Luxury overwater bungalows in crystal-clear turquoise waters",
    highlights: ["Overwater Villas", "Snorkeling", "Spa Resorts"],
    bestTime: "November to April",
    climate: "Tropical monsoon",
  },
  iceland: {
    name: "Reykjavik, Iceland",
    location: "Capital Region, Iceland",
    category: "Nordic Destination",
    rating: 4.8,
    reviews: 987,
    images: ["/iceland-northern-lights-reykjavik.jpg", "/iceland-blue-lagoon.jpg", "/iceland-glacier-landscape.jpg"],
    description: "Land of fire and ice with stunning natural phenomena and unique landscapes",
    highlights: ["Northern Lights", "Blue Lagoon", "Glacier Tours"],
    bestTime: "June to August, September to March (Northern Lights)",
    climate: "Subarctic oceanic",
  },
}

export function DestinationHero({ destinationId }: DestinationHeroProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)

  const destinationData = destinationsData[destinationId] || destinationsData["santorini"]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % destinationData.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + destinationData.images.length) % destinationData.images.length)
  }

  return (
    <section className="relative">
      {/* Image Gallery */}
      <div className="relative h-[400px] md:h-[500px] overflow-hidden">
        <img
          src={destinationData.images[currentImageIndex] || "/placeholder.svg"}
          alt={destinationData.name}
          className="w-full h-full object-cover"
        />

        {/* Image Navigation */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
          onClick={prevImage}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background"
          onClick={nextImage}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        {/* Image Indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {destinationData.images.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentImageIndex ? "bg-white" : "bg-white/50"
              }`}
              onClick={() => setCurrentImageIndex(index)}
            />
          ))}
        </div>

        {/* Top Actions */}
        <div className="absolute top-4 right-4 flex gap-2">
          <Button variant="ghost" size="icon" className="bg-background/80 hover:bg-background">
            <Camera className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-background/80 hover:bg-background"
            onClick={() => setIsFavorite(!isFavorite)}
          >
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button variant="ghost" size="icon" className="bg-background/80 hover:bg-background">
            <Share className="h-4 w-4" />
          </Button>
        </div>

        {/* Discount Badge */}
        {destinationData.discount && (
          <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground">
            -{destinationData.discount}% OFF
          </Badge>
        )}
      </div>

      {/* Content Overlay */}
      <div className="container relative -mt-20 z-10">
        <Card className="p-6 bg-card/95 backdrop-blur-sm">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{destinationData.category}</Badge>
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{destinationData.rating}</span>
                  <span className="text-muted-foreground">({destinationData.reviews} reviews)</span>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold">{destinationData.name}</h1>

              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{destinationData.location}</span>
              </div>

              <p className="text-muted-foreground max-w-2xl">{destinationData.description}</p>
            </div>

            <div className="text-right">
              <div className="text-sm text-muted-foreground mb-1">Starting from</div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold text-primary">$299</span>
                <span className="text-muted-foreground">per person</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">5-day package</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
