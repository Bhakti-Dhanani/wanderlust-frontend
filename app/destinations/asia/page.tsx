import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Calendar, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const asiaDestinations = [
  {
    id: "tokyo",
    name: "Tokyo, Japan",
    image: "/tokyo-japan-city-skyline-neon-lights.jpg",
    rating: 4.8,
    reviews: 3521,
    price: 899,
    duration: "7 days",
    description: "Modern metropolis blending traditional culture with cutting-edge technology",
    highlights: ["Cultural Sites", "Street Food", "Shopping"],
    country: "Japan",
  },
  {
    id: "bali",
    name: "Bali, Indonesia",
    image: "/bali-tropical-paradise-rice-terraces.jpg",
    rating: 4.7,
    reviews: 1923,
    price: 599,
    duration: "6 days",
    description: "Tropical paradise with ancient temples, lush rice terraces, and pristine beaches",
    highlights: ["Beach Resorts", "Temple Tours", "Spa Treatments"],
    country: "Indonesia",
  },
  {
    id: "maldives",
    name: "Maldives",
    image: "/maldives-overwater-bungalows-crystal-clear-water.jpg",
    rating: 4.9,
    reviews: 1654,
    price: 1299,
    duration: "4 days",
    description: "Luxury overwater bungalows in crystal-clear turquoise waters",
    highlights: ["Overwater Villas", "Snorkeling", "Spa Resorts"],
    country: "Maldives",
  },
  {
    id: "thailand",
    name: "Bangkok, Thailand",
    image: "/bangkok-thailand-temples-street-food.jpg",
    rating: 4.6,
    reviews: 2847,
    price: 449,
    duration: "5 days",
    description: "Vibrant capital with ornate temples, bustling markets, and incredible street food",
    highlights: ["Grand Palace", "Floating Markets", "Thai Massage"],
    country: "Thailand",
  },
  {
    id: "singapore",
    name: "Singapore",
    image: "/singapore-marina-bay-sands-skyline.jpg",
    rating: 4.5,
    reviews: 1987,
    price: 799,
    duration: "4 days",
    description: "Modern city-state with futuristic architecture and diverse cuisine",
    highlights: ["Marina Bay", "Gardens by the Bay", "Hawker Centers"],
    country: "Singapore",
  },
  {
    id: "seoul",
    name: "Seoul, South Korea",
    image: "/seoul-south-korea-palaces-modern-city.jpg",
    rating: 4.4,
    reviews: 1456,
    price: 699,
    duration: "5 days",
    description: "Dynamic capital blending ancient palaces with K-pop culture and technology",
    highlights: ["Gyeongbokgung Palace", "Myeongdong", "Gangnam District"],
    country: "South Korea",
  },
]

export default function AsiaDestinationsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-600/10 to-red-600/10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2 mb-4">
              <MapPin className="h-6 w-6 text-primary" />
              <Badge variant="secondary" className="text-sm">
                Asia
              </Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Explore Asia</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Immerse yourself in ancient traditions, modern innovations, and diverse cultures across Asia's most
              captivating destinations
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Asian Destinations</h2>
            <p className="text-muted-foreground">{asiaDestinations.length} destinations available</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {asiaDestinations.map((destination) => (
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
