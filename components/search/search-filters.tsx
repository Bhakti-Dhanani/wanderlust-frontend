"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

export function SearchFilters() {
  const [priceRange, setPriceRange] = useState([100, 1000])
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  const filterCategories = [
    {
      title: "Property Type",
      options: ["Hotel", "Resort", "Villa", "Apartment", "Hostel", "Boutique"],
    },
    {
      title: "Amenities",
      options: ["Free WiFi", "Pool", "Spa", "Gym", "Restaurant", "Bar", "Beach Access", "Pet Friendly"],
    },
    {
      title: "Star Rating",
      options: ["5 Stars", "4 Stars", "3 Stars", "2 Stars", "1 Star"],
    },
    {
      title: "Meal Plans",
      options: ["Breakfast Included", "Half Board", "Full Board", "All Inclusive"],
    },
  ]

  const toggleFilter = (filter: string) => {
    setSelectedFilters((prev) => (prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]))
  }

  const clearAllFilters = () => {
    setSelectedFilters([])
    setPriceRange([100, 1000])
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Filters</CardTitle>
            {selectedFilters.length > 0 && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear all
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Active Filters */}
          {selectedFilters.length > 0 && (
            <div className="space-y-2">
              <Label className="text-sm font-medium">Active Filters</Label>
              <div className="flex flex-wrap gap-2">
                {selectedFilters.map((filter) => (
                  <Badge key={filter} variant="secondary" className="flex items-center gap-1">
                    {filter}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 hover:bg-transparent"
                      onClick={() => toggleFilter(filter)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </Badge>
                ))}
              </div>
              <Separator />
            </div>
          )}

          {/* Price Range */}
          <div className="space-y-3">
            <Label className="text-sm font-medium">Price Range (per night)</Label>
            <div className="px-2">
              <Slider
                value={priceRange}
                onValueChange={setPriceRange}
                max={2000}
                min={50}
                step={50}
                className="w-full"
              />
            </div>
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}+</span>
            </div>
          </div>

          <Separator />

          {/* Filter Categories */}
          {filterCategories.map((category) => (
            <div key={category.title} className="space-y-3">
              <Label className="text-sm font-medium">{category.title}</Label>
              <div className="space-y-2">
                {category.options.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={selectedFilters.includes(option)}
                      onCheckedChange={() => toggleFilter(option)}
                    />
                    <Label htmlFor={option} className="text-sm font-normal cursor-pointer">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
              <Separator />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
