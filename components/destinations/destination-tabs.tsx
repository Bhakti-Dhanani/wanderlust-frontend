"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  Wifi,
  Car,
  Utensils,
  Waves,
  Space as Spa,
  Star,
  MapPin,
  ThumbsUp,
  ThumbsDown,
  Train,
  Coffee,
  WifiIcon,
} from "lucide-react"

interface DestinationTabsProps {
  destinationId: string
}

const destinationContent: Record<string, any> = {
  "paris-hotel": {
    description: [
      "Experience the epitome of Parisian elegance at Le Grand Hotel Paris, a magnificent 5-star property located in the heart of the city's most prestigious district. Our hotel combines classic French sophistication with modern luxury amenities.",
      "Each of our beautifully appointed rooms and suites offers stunning views of the city, featuring marble bathrooms, premium linens, and state-of-the-art technology. Guests can enjoy world-class dining at our Michelin-starred restaurant, relax at our full-service spa, or explore the nearby attractions including the Louvre, Arc de Triomphe, and luxury shopping on Champs-Élysées.",
      "Our dedicated concierge team is available 24/7 to ensure your stay is nothing short of extraordinary, from restaurant reservations to private tours and transportation arrangements.",
    ],
    amenities: [
      { icon: Wifi, name: "Free WiFi", available: true },
      { icon: Car, name: "Valet Parking", available: true },
      { icon: Utensils, name: "Michelin Restaurant", available: true },
      { icon: Spa, name: "Luxury Spa", available: true },
      { icon: Star, name: "24/7 Concierge", available: true },
      { icon: Coffee, name: "Room Service", available: true },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & City Center",
        activities: [
          "Check-in at Le Grand Hotel Paris",
          "Welcome champagne at the hotel bar",
          "Evening stroll along Champs-Élysées",
          "Dinner at nearby French bistro",
        ],
      },
      {
        day: 2,
        title: "Classic Paris Tour",
        activities: [
          "Visit Eiffel Tower (morning)",
          "Seine River cruise",
          "Lunch at Trocadéro",
          "Louvre Museum guided tour",
          "Evening at Montmartre",
        ],
      },
      {
        day: 3,
        title: "Culture & Shopping",
        activities: [
          "Notre-Dame Cathedral",
          "Latin Quarter exploration",
          "Shopping at Galeries Lafayette",
          "Afternoon tea at hotel",
          "Opera show (optional)",
        ],
      },
    ],
    nearbyAttractions: [
      { name: "Arc de Triomphe", distance: "2 min walk" },
      { name: "Louvre Museum", distance: "8 min walk" },
      { name: "Eiffel Tower", distance: "15 min drive" },
      { name: "Notre-Dame Cathedral", distance: "12 min drive" },
    ],
    transportation: [
      { name: "Charles de Gaulle Airport", distance: "45 min drive" },
      { name: "Gare du Nord Station", distance: "20 min drive" },
      { name: "Metro Station", distance: "3 min walk" },
      { name: "Bus Stop", distance: "1 min walk" },
    ],
  },
  "tokyo-experience": {
    description: [
      "Immerse yourself in the vibrant culture of Tokyo with our comprehensive cultural experience package. Discover the perfect blend of ancient traditions and cutting-edge modernity that makes Tokyo unique.",
      "This carefully curated experience includes visits to historic temples, traditional tea ceremonies, authentic sushi-making classes, and guided tours through both traditional neighborhoods and futuristic districts like Shibuya and Harajuku.",
      "Led by local experts who speak fluent English, you'll gain insider access to hidden gems and authentic experiences that most tourists never discover.",
    ],
    amenities: [
      { icon: Star, name: "Expert Local Guide", available: true },
      { icon: Utensils, name: "Authentic Meals", available: true },
      { icon: Train, name: "Transportation", available: true },
      { icon: Coffee, name: "Tea Ceremony", available: true },
      { icon: MapPin, name: "Temple Access", available: true },
      { icon: WifiIcon, name: "Photo Service", available: true },
    ],
    itinerary: [
      {
        day: 1,
        title: "Traditional Tokyo",
        activities: [
          "Visit Senso-ji Temple in Asakusa",
          "Traditional tea ceremony experience",
          "Lunch at historic soba restaurant",
          "Explore traditional crafts in Ueno",
          "Evening in Golden Gai district",
        ],
      },
      {
        day: 2,
        title: "Modern Tokyo",
        activities: [
          "Shibuya Crossing experience",
          "Harajuku fashion district tour",
          "Sushi-making class in Tsukiji",
          "Tokyo Skytree observation",
          "Robot Restaurant show",
        ],
      },
      {
        day: 3,
        title: "Hidden Gems",
        activities: [
          "Private garden visit",
          "Local market food tour",
          "Artisan workshop experience",
          "Sake tasting session",
          "Farewell dinner at izakaya",
        ],
      },
    ],
    nearbyAttractions: [
      { name: "Shibuya Crossing", distance: "5 min walk" },
      { name: "Meiji Shrine", distance: "10 min walk" },
      { name: "Tokyo Skytree", distance: "20 min train" },
      { name: "Imperial Palace", distance: "15 min train" },
    ],
    transportation: [
      { name: "Narita Airport", distance: "60 min train" },
      { name: "Haneda Airport", distance: "30 min train" },
      { name: "JR Shibuya Station", distance: "2 min walk" },
      { name: "Metro Station", distance: "1 min walk" },
    ],
  },
  "bali-resort": {
    description: [
      "Escape to paradise at our luxury Bali resort, nestled among lush rice terraces and tropical gardens in the cultural heart of Ubud. Experience the perfect blend of Balinese hospitality and modern luxury amenities.",
      "Our resort features traditional Balinese architecture with contemporary comforts, including private villas with infinity pools, world-class spa treatments, and organic farm-to-table dining experiences.",
      "Immerse yourself in local culture with daily yoga sessions, traditional cooking classes, and guided tours to nearby temples and artisan villages.",
    ],
    amenities: [
      { icon: Waves, name: "Infinity Pool", available: true },
      { icon: Spa, name: "Balinese Spa", available: true },
      { icon: Utensils, name: "Organic Restaurant", available: true },
      { icon: Wifi, name: "Free WiFi", available: true },
      { icon: Star, name: "Yoga Classes", available: true },
      { icon: Car, name: "Airport Transfer", available: true },
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Relaxation",
        activities: [
          "Welcome ceremony with flower garlands",
          "Check-in to private villa",
          "Sunset yoga session",
          "Traditional Balinese dinner",
          "Evening spa treatment",
        ],
      },
      {
        day: 2,
        title: "Cultural Immersion",
        activities: [
          "Visit to Tegallalang Rice Terraces",
          "Traditional cooking class",
          "Lunch with local family",
          "Artisan village tour",
          "Temple ceremony participation",
        ],
      },
      {
        day: 3,
        title: "Adventure & Wellness",
        activities: [
          "Sunrise volcano hike",
          "Natural hot springs visit",
          "Organic farm tour",
          "Meditation session",
          "Farewell dinner under stars",
        ],
      },
    ],
    nearbyAttractions: [
      { name: "Tegallalang Rice Terraces", distance: "10 min drive" },
      { name: "Sacred Monkey Forest", distance: "5 min walk" },
      { name: "Ubud Palace", distance: "15 min walk" },
      { name: "Mount Batur", distance: "45 min drive" },
    ],
    transportation: [
      { name: "Ngurah Rai Airport", distance: "60 min drive" },
      { name: "Ubud Center", distance: "10 min walk" },
      { name: "Art Market", distance: "12 min walk" },
      { name: "Yoga Barn", distance: "8 min walk" },
    ],
  },
}

const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "/placeholder.svg?height=40&width=40",
    rating: 5,
    date: "2 weeks ago",
    title: "Absolutely perfect stay!",
    content:
      "The hotel exceeded all expectations. The staff was incredibly welcoming, the room was spacious and beautifully decorated, and the location couldn't be better. The breakfast was outstanding and the concierge helped us with all our plans.",
    helpful: 12,
    images: ["/placeholder.svg?height=100&width=100", "/placeholder.svg?height=100&width=100"],
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "/placeholder.svg?height=40&width=40",
    rating: 4,
    date: "1 month ago",
    title: "Great location, excellent service",
    content:
      "Loved the central location - walking distance to all major attractions. The room was clean and comfortable, though a bit smaller than expected. The hotel restaurant serves amazing French cuisine.",
    helpful: 8,
    images: [],
  },
  {
    id: 3,
    name: "Emma Wilson",
    avatar: "/placeholder.svg?height=40&width=40",
    rating: 5,
    date: "2 months ago",
    title: "Luxury at its finest",
    content:
      "From the moment we arrived, we felt like royalty. The spa treatments were incredible, the room had a beautiful view of the city, and every detail was perfect. Will definitely return!",
    helpful: 15,
    images: ["/placeholder.svg?height=100&width=100"],
  },
]

const ratingBreakdown = [
  { stars: 5, count: 847, percentage: 68 },
  { stars: 4, count: 312, percentage: 25 },
  { stars: 3, count: 62, percentage: 5 },
  { stars: 2, count: 19, percentage: 1.5 },
  { stars: 1, count: 7, percentage: 0.5 },
]

export function DestinationTabs({ destinationId }: DestinationTabsProps) {
  const [activeTab, setActiveTab] = useState("overview")

  const content = destinationContent[destinationId] || destinationContent["paris-hotel"]

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
        <TabsTrigger value="reviews">Reviews</TabsTrigger>
        <TabsTrigger value="location">Location</TabsTrigger>
      </TabsList>

      <TabsContent value="overview" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-4">About this place</h3>
            <div className="space-y-4 text-muted-foreground">
              {content.description.map((paragraph: string, index: number) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {content.amenities.map((amenity: any) => {
                const IconComponent = amenity.icon
                return (
                  <div
                    key={amenity.name}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${
                      amenity.available
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-gray-200 bg-gray-50 text-gray-400"
                    }`}
                  >
                    <IconComponent className="h-5 w-5" />
                    <span className="text-sm font-medium">{amenity.name}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-4">House Rules</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Check-in</span>
                <span className="font-medium">3:00 PM - 12:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span>Check-out</span>
                <span className="font-medium">12:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Maximum guests</span>
                <span className="font-medium">4 guests</span>
              </div>
              <Separator />
              <div className="space-y-2">
                <p className="font-medium">Additional Rules:</p>
                <ul className="space-y-1 text-muted-foreground ml-4">
                  <li>• No smoking in rooms</li>
                  <li>• No pets allowed</li>
                  <li>• No parties or events</li>
                  <li>• Quiet hours: 10:00 PM - 8:00 AM</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="itinerary" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-4">Suggested 3-Day Itinerary</h3>
            <div className="space-y-6">
              {content.itinerary.map((day: any) => (
                <div key={day.day} className="border-l-2 border-primary pl-6 relative">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-primary rounded-full"></div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-lg">
                        Day {day.day}: {day.title}
                      </h4>
                    </div>
                    <ul className="space-y-2">
                      {day.activities.map((activity: string, index: number) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-muted-foreground rounded-full mt-2 flex-shrink-0"></div>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="reviews" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold">Guest Reviews</h3>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="text-lg font-semibold">4.8</span>
                <span className="text-muted-foreground">(1,247 reviews)</span>
              </div>
            </div>

            {/* Rating Breakdown */}
            <div className="space-y-3 mb-8">
              {ratingBreakdown.map((rating) => (
                <div key={rating.stars} className="flex items-center gap-3">
                  <div className="flex items-center gap-1 w-12">
                    <span className="text-sm">{rating.stars}</span>
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  </div>
                  <Progress value={rating.percentage} className="flex-1 h-2" />
                  <span className="text-sm text-muted-foreground w-12 text-right">{rating.count}</span>
                </div>
              ))}
            </div>

            <Separator className="mb-6" />

            {/* Individual Reviews */}
            <div className="space-y-6">
              {reviews.map((review) => (
                <div key={review.id} className="space-y-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={review.avatar || "/placeholder.svg"}
                      alt={review.name}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium">{review.name}</h4>
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm font-medium">{review.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{review.content}</p>

                      {review.images.length > 0 && (
                        <div className="flex gap-2 mb-3">
                          {review.images.map((image, index) => (
                            <img
                              key={index}
                              src={image || "/placeholder.svg"}
                              alt={`Review image ${index + 1}`}
                              className="w-16 h-16 rounded-lg object-cover"
                            />
                          ))}
                        </div>
                      )}

                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <ThumbsUp className="h-3 w-3 mr-1" />
                          Helpful ({review.helpful})
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <ThumbsDown className="h-3 w-3 mr-1" />
                          Not helpful
                        </Button>
                      </div>
                    </div>
                  </div>
                  <Separator />
                </div>
              ))}
            </div>

            <div className="text-center mt-6">
              <Button variant="outline">Show all reviews</Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="location" className="space-y-6">
        <Card>
          <CardContent className="pt-6">
            <h3 className="text-xl font-semibold mb-4">Location & Nearby</h3>

            {/* Map Placeholder */}
            <div className="w-full h-64 bg-muted rounded-lg flex items-center justify-center mb-6">
              <div className="text-center">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-muted-foreground">Interactive map would be displayed here</p>
                <p className="text-sm text-muted-foreground">
                  {destinationId === "tokyo-experience"
                    ? "Shibuya, Tokyo, Japan"
                    : destinationId === "bali-resort"
                      ? "Ubud, Bali, Indonesia"
                      : "Champs-Élysées, Paris, France"}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Nearby Attractions</h4>
                <div className="space-y-2">
                  {content.nearbyAttractions.map((attraction: any, index: number) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>{attraction.name}</span>
                      <span className="text-muted-foreground">{attraction.distance}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Transportation</h4>
                <div className="space-y-2">
                  {content.transportation.map((transport: any, index: number) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>{transport.name}</span>
                      <span className="text-muted-foreground">{transport.distance}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
