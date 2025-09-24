import type { Metadata } from "next"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { SearchResults } from "@/components/search/search-results"
import { SearchFilters } from "@/components/search/search-filters"
import { SearchHeader } from "@/components/search/search-header"

export const metadata: Metadata = {
  title: "Search Results - Wanderlust",
  description: "Find your perfect travel destination",
}

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <SearchHeader />
        <div className="container py-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-1">
              <SearchFilters />
            </div>
            <div className="lg:col-span-3">
              <SearchResults />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
