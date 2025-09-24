import { HeroSection } from "@/components/home/hero-section"
import { FeaturedDestinations } from "@/components/home/featured-destinations"
import { TrendingExperiences } from "@/components/home/trending-experiences"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedDestinations />
      <TrendingExperiences />
    </>
  )
}
