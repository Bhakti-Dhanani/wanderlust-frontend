import Link from "next/link"
import { Plane, Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Plane className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Wanderlust</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Discover amazing destinations and create unforgettable memories with our curated travel experiences.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-muted-foreground hover:text-primary">
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Destinations</h3>
            <div className="space-y-2 text-sm">
              <Link href="/destinations/europe" className="block text-muted-foreground hover:text-primary">
                Europe
              </Link>
              <Link href="/destinations/asia" className="block text-muted-foreground hover:text-primary">
                Asia
              </Link>
              <Link href="/destinations/americas" className="block text-muted-foreground hover:text-primary">
                Americas
              </Link>
              <Link href="/destinations/africa" className="block text-muted-foreground hover:text-primary">
                Africa
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Support</h3>
            <div className="space-y-2 text-sm">
              <Link href="/help" className="block text-muted-foreground hover:text-primary">
                Help Center
              </Link>
              <Link href="/contact" className="block text-muted-foreground hover:text-primary">
                Contact Us
              </Link>
              <Link href="/faq" className="block text-muted-foreground hover:text-primary">
                FAQ
              </Link>
              <Link href="/support" className="block text-muted-foreground hover:text-primary">
                Customer Support
              </Link>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Company</h3>
            <div className="space-y-2 text-sm">
              <Link href="/about" className="block text-muted-foreground hover:text-primary">
                About Us
              </Link>
              <Link href="/careers" className="block text-muted-foreground hover:text-primary">
                Careers
              </Link>
              <Link href="/privacy" className="block text-muted-foreground hover:text-primary">
                Privacy Policy
              </Link>
              <Link href="/terms" className="block text-muted-foreground hover:text-primary">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Wanderlust. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
