"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Mail, Smartphone } from "lucide-react"

interface NotificationSetting {
  id: string
  title: string
  description: string
  email: boolean
  push: boolean
  sms: boolean
}

const initialSettings: NotificationSetting[] = [
  {
    id: "booking-confirmations",
    title: "Booking Confirmations",
    description: "Get notified when your booking is confirmed",
    email: true,
    push: true,
    sms: false,
  },
  {
    id: "payment-updates",
    title: "Payment Updates",
    description: "Notifications about payment status and receipts",
    email: true,
    push: true,
    sms: true,
  },
  {
    id: "trip-reminders",
    title: "Trip Reminders",
    description: "Reminders about upcoming trips and check-ins",
    email: true,
    push: true,
    sms: false,
  },
  {
    id: "special-offers",
    title: "Special Offers",
    description: "Deals and promotions tailored for you",
    email: false,
    push: false,
    sms: false,
  },
  {
    id: "travel-updates",
    title: "Travel Updates",
    description: "Flight delays, gate changes, and travel advisories",
    email: true,
    push: true,
    sms: true,
  },
  {
    id: "reviews-requests",
    title: "Review Requests",
    description: "Requests to review your recent trips",
    email: true,
    push: false,
    sms: false,
  },
]

export function NotificationSettings() {
  const [settings, setSettings] = useState(initialSettings)
  const [frequency, setFrequency] = useState("immediate")

  const updateSetting = (id: string, type: "email" | "push" | "sms", value: boolean) => {
    setSettings(settings.map((setting) => (setting.id === id ? { ...setting, [type]: value } : setting)))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Notification Settings</h1>
        <p className="text-muted-foreground">Manage how and when you receive notifications</p>
      </div>

      {/* Notification Frequency */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Frequency</CardTitle>
          <CardDescription>Choose how often you want to receive non-urgent notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="frequency">Email Digest Frequency</Label>
            <Select value={frequency} onValueChange={setFrequency}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="immediate">Immediate</SelectItem>
                <SelectItem value="daily">Daily Digest</SelectItem>
                <SelectItem value="weekly">Weekly Digest</SelectItem>
                <SelectItem value="never">Never</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notification Types */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Types</CardTitle>
          <CardDescription>Choose which notifications you want to receive and how</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Header */}
            <div className="grid grid-cols-4 gap-4 pb-2 border-b">
              <div className="font-medium">Notification</div>
              <div className="flex items-center justify-center gap-2 font-medium">
                <Mail className="h-4 w-4" />
                Email
              </div>
              <div className="flex items-center justify-center gap-2 font-medium">
                <Bell className="h-4 w-4" />
                Push
              </div>
              <div className="flex items-center justify-center gap-2 font-medium">
                <Smartphone className="h-4 w-4" />
                SMS
              </div>
            </div>

            {/* Settings */}
            {settings.map((setting) => (
              <div key={setting.id} className="grid grid-cols-4 gap-4 items-center">
                <div>
                  <div className="font-medium">{setting.title}</div>
                  <div className="text-sm text-muted-foreground">{setting.description}</div>
                </div>
                <div className="flex justify-center">
                  <Switch
                    checked={setting.email}
                    onCheckedChange={(checked) => updateSetting(setting.id, "email", checked)}
                  />
                </div>
                <div className="flex justify-center">
                  <Switch
                    checked={setting.push}
                    onCheckedChange={(checked) => updateSetting(setting.id, "push", checked)}
                  />
                </div>
                <div className="flex justify-center">
                  <Switch
                    checked={setting.sms}
                    onCheckedChange={(checked) => updateSetting(setting.id, "sms", checked)}
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contact Preferences */}
      <Card>
        <CardHeader>
          <CardTitle>Contact Preferences</CardTitle>
          <CardDescription>Update your contact information for notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <input
                id="email"
                type="email"
                defaultValue="sarah.johnson@example.com"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <input
                id="phone"
                type="tel"
                defaultValue="+1 (555) 123-4567"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button>Save Notification Settings</Button>
      </div>
    </div>
  )
}
