import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Clock, Users, Search, Filter, MapPin } from "lucide-react"
import Image from "next/image"

const experiences = [
  {
    id: "cooking-class-italy",
    name: "Authentic Italian Cooking Class",
    location: "Tuscany, Italy",
    image: "/italian-pasta-class.png",
    rating: 4.9,
    reviews: 847,
    price: 89,
    duration: "3 hours",
    groupSize: "8-12 people",
    category: "Food & Drink",
    description: "Learn to make fresh pasta and traditional sauces with a local chef in a charming Tuscan kitchen",
    highlights: ["Hands-on cooking", "Local ingredients", "Recipe booklet", "Wine tasting"],
  },
  {
    id: "safari-kenya",
    name: "Big Five Safari Adventure",
    location: "Maasai Mara, Kenya",
    image: "/african-safari-lions-elephants.jpg",
    rating: 4.8,
    reviews: 1234,
    price: 299,
    duration: "Full day",
    groupSize: "6-8 people",
    category: "Wildlife",
    description: "Experience the thrill of spotting the Big Five in their natural habitat with expert guides",
    highlights: ["Professional guide", "Game drive", "Lunch included", "Photography tips"],
  },
  {
    id: "northern-lights-iceland",
    name: "Northern Lights Photography Tour",
    location: "Reykjavik, Iceland",
    image: "/northern-lights-aurora-borealis-iceland.jpg",
    rating: 4.7,
    reviews: 623,
    price: 149,
    duration: "4-6 hours",
    groupSize: "10-15 people",
    category: "Nature",
    description: "Chase the magical Northern Lights and learn photography techniques to capture the perfect shot",
    highlights: ["Photography guidance", "Warm clothing provided", "Hot chocolate", "Small group"],
  },
  {
    id: "temple-meditation-bali",
    name: "Sunrise Temple Meditation",
    location: "Ubud, Bali",
    image: "/bali-temple-meditation-sunrise.jpg",
    rating: 4.6,
    reviews: 456,
    price: 45,
    duration: "2 hours",
    groupSize: "5-10 people",
    category: "Wellness",
    description: "Start your day with peaceful meditation at an ancient temple as the sun rises over the jungle",
    highlights: ["Guided meditation", "Temple blessing", "Healthy breakfast", "Spiritual experience"],
  },
  {
    id: "flamenco-seville",
    name: "Flamenco Dancing Workshop",
    location: "Seville, Spain",
    image: "/flamenco-dancing-seville-spain.jpg",
    rating: 4.5,
    reviews: 789,
    price: 65,
    duration: "2 hours",
    groupSize: "8-12 people",
    category: "Culture",
    description: "Learn the passionate art of flamenco dancing from professional dancers in the heart of Andalusia",
    highlights: ["Professional instruction", "Traditional costumes", "Live guitar music", "Performance opportunity"],
  },
  {
    id: "street-food-bangkok",
    name: "Bangkok Street Food Adventure",
    location: "Bangkok, Thailand",
    image: "/placeholder.svg?height=300&width=400",
    rating: 4.8,
    reviews: 1156,
    price: 35,
    duration: "3 hours",
    groupSize: "6-10 people",
    category: "Food & Drink",
    description: "Explore Bangkok's vibrant street food scene and taste authentic local dishes with a foodie guide",
    highlights: ["10+ food tastings", "Local markets", "Cultural insights", "Vegetarian options"],
  },
]

const categories = ["All", "Food & Drink", "Wildlife", "Nature", "Wellness", "Culture", "Adventure"]

export default function ExperiencesPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600/10 to-blue-600/10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">Unique Travel Experiences</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Discover authentic local experiences and create memories that last a lifetime
            </p>

            {/* Search and Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input placeholder="Search experiences..." className="pl-10 h-12" />
              </div>
              <Select>
                <SelectTrigger className="w-full md:w-48 h-12">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category.toLowerCase()}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button size="lg" className="h-12 px-8">
                Search
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button key={category} variant="outline" size="sm">
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">Featured Experiences</h2>
            <p className="text-muted-foreground">{experiences.length} experiences available</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {experiences.map((experience) => (
              <Card key={experience.id} className="group hover:shadow-lg transition-shadow overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={experience.image || "/placeholder.svg"}
                    alt={experience.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-black">
                      {experience.category}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">${experience.price}</Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors mb-1">
                        {experience.name}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {experience.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{experience.rating}</span>
                      <span className="text-sm text-muted-foreground">({experience.reviews})</span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 text-sm">{experience.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {experience.highlights.slice(0, 3).map((highlight) => (
                      <Badge key={highlight} variant="outline" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {experience.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {experience.groupSize}
                    </div>
                  </div>

                  <Button className="w-full">Book Experience</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
