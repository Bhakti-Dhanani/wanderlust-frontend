import { SupportChat } from "@/components/chat/support-chat"

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Customer Support</h1>
          <p className="text-gray-600 mt-2">Get help with your bookings and travel questions.</p>
        </div>
        <SupportChat />
      </div>
    </div>
  )
}
