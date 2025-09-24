import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Users, Star } from "lucide-react"

const experiences = [
  {
    id: 1,
    title: "Northern Lights Photography Tour",
    location: "Iceland",
    image: "/northern-lights-aurora-iceland-photography.jpg",
    price: "$189",
    duration: "8 hours",
    groupSize: "12 people max",
    rating: 4.9,
    category: "Photography",
    highlights: ["Professional guide", "Camera equipment", "Hot chocolate"],
  },
  {
    id: 2,
    title: "Cooking Class with Local Chef",
    location: "Tuscany, Italy",
    image: "/tuscany-cooking-class-italian-food.jpg",
    price: "$129",
    duration: "4 hours",
    groupSize: "8 people max",
    rating: 4.8,
    category: "Culinary",
    highlights: ["Market visit", "3-course meal", "Recipe book"],
  },
  {
    id: 3,
    title: "Sunrise Hot Air Balloon",
    location: "Cappadocia, Turkey",
    image: "/cappadocia-hot-air-balloon-sunrise.jpg",
    price: "$299",
    duration: "3 hours",
    groupSize: "16 people max",
    rating: 4.9,
    category: "Adventure",
    highlights: ["Champagne toast", "Certificate", "Hotel pickup"],
  },
]

export function TrendingExperiences() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">Trending Experiences</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Unique activities and unforgettable moments curated by local experts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experiences.map((experience) => (
            <Card
              key={experience.id}
              className="group cursor-pointer overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={experience.image || "/placeholder.svg"}
                  alt={experience.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
                  {experience.category}
                </Badge>
                <div className="absolute top-3 right-3 bg-background/90 rounded-full px-2 py-1 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium">{experience.rating}</span>
                </div>
              </div>

              <CardContent className="p-4 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-lg line-clamp-2">{experience.title}</h3>
                  <p className="text-sm text-muted-foreground">{experience.location}</p>
                </div>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{experience.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>{experience.groupSize}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1">
                    {experience.highlights.map((highlight, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-lg font-bold text-primary">{experience.price}</span>
                  <Button size="sm">Book Now</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            View All Experiences
          </Button>
        </div>
      </div>
    </section>
  )
}
