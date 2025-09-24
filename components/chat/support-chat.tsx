"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Phone, Mail, Clock } from "lucide-react"

const supportOptions = [
  {
    title: "Live Chat",
    description: "Get instant help from our support team",
    icon: MessageCircle,
    status: "Available",
    action: "Start Chat",
  },
  {
    title: "Phone Support",
    description: "Call us for urgent matters",
    icon: Phone,
    status: "Available 9AM-6PM",
    action: "Call Now",
  },
  {
    title: "Email Support",
    description: "Send us a detailed message",
    icon: Mail,
    status: "Response in 24h",
    action: "Send Email",
  },
]

const faqItems = [
  {
    question: "How can I modify my booking?",
    answer:
      "You can modify your booking up to 24 hours before check-in through your dashboard or by contacting support.",
  },
  {
    question: "What is your cancellation policy?",
    answer: "Free cancellation up to 48 hours before check-in. After that, a 50% fee applies.",
  },
  {
    question: "How do I add extra services to my booking?",
    answer: "Extra services can be added through your booking details page or by messaging the property directly.",
  },
]

export function SupportChat() {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [message, setMessage] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")

  const handleStartChat = () => {
    // Redirect to live chat or open chat widget
    window.location.href = "/messages"
  }

  const handleSendEmail = () => {
    // Handle email submission
    console.log("Sending email:", { email, subject, message })
    // Reset form
    setEmail("")
    setSubject("")
    setMessage("")
    setSelectedOption(null)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Support Options */}
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>How can we help you?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {supportOptions.map((option) => {
                const Icon = option.icon
                return (
                  <Card
                    key={option.title}
                    className={`cursor-pointer transition-colors hover:bg-blue-50 ${
                      selectedOption === option.title ? "border-blue-500 bg-blue-50" : ""
                    }`}
                    onClick={() => setSelectedOption(option.title)}
                  >
                    <CardContent className="p-6 text-center">
                      <Icon className="h-8 w-8 mx-auto mb-3 text-blue-600" />
                      <h3 className="font-medium mb-2">{option.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{option.description}</p>
                      <Badge variant="secondary" className="mb-3">
                        {option.status}
                      </Badge>
                      <Button
                        size="sm"
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation()
                          if (option.title === "Live Chat") {
                            handleStartChat()
                          }
                        }}
                      >
                        {option.action}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Email Form */}
            {selectedOption === "Email Support" && (
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Send us a message</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
                </div>
                <Textarea
                  placeholder="Describe your issue or question..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                />
                <Button onClick={handleSendEmail} className="w-full">
                  Send Message
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* FAQ */}
      <div>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="mr-2 h-5 w-5" />
              Quick Answers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <div key={index} className="border-b pb-4 last:border-b-0">
                  <h4 className="font-medium text-sm mb-2">{item.question}</h4>
                  <p className="text-sm text-gray-600">{item.answer}</p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent">
              View All FAQs
            </Button>
          </CardContent>
        </Card>

        {/* Contact Info */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center text-sm">
              <Phone className="mr-2 h-4 w-4 text-gray-400" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center text-sm">
              <Mail className="mr-2 h-4 w-4 text-gray-400" />
              <span>support@wanderlust.com</span>
            </div>
            <div className="flex items-center text-sm">
              <Clock className="mr-2 h-4 w-4 text-gray-400" />
              <span>Mon-Fri 9AM-6PM EST</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
