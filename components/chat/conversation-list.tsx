"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, MessageSquarePlus } from "lucide-react"
import { cn } from "@/lib/utils"

const conversations = [
  {
    id: "1",
    name: "Support Team",
    lastMessage: "Thanks for contacting us! How can we help?",
    timestamp: "2 min ago",
    unread: 2,
    avatar: "/placeholder.svg?height=40&width=40",
    online: true,
  },
  {
    id: "2",
    name: "Hotel Santorini",
    lastMessage: "Your booking has been confirmed for June 15th",
    timestamp: "1 hour ago",
    unread: 0,
    avatar: "/placeholder.svg?height=40&width=40",
    online: false,
  },
  {
    id: "3",
    name: "Tokyo Guide Service",
    lastMessage: "Looking forward to showing you around Tokyo!",
    timestamp: "3 hours ago",
    unread: 1,
    avatar: "/placeholder.svg?height=40&width=40",
    online: true,
  },
]

interface ConversationListProps {
  selectedConversation: string | null
  onSelectConversation: (id: string) => void
}

export function ConversationList({ selectedConversation, onSelectConversation }: ConversationListProps) {
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Messages</h2>
          <Button size="sm" variant="outline">
            <MessageSquarePlus className="h-4 w-4" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            onClick={() => onSelectConversation(conversation.id)}
            className={cn(
              "flex items-center p-4 hover:bg-gray-50 cursor-pointer border-b transition-colors",
              selectedConversation === conversation.id && "bg-blue-50 border-blue-200",
            )}
          >
            <div className="relative">
              <Avatar>
                <AvatarImage src={conversation.avatar || "/placeholder.svg"} alt={conversation.name} />
                <AvatarFallback>
                  {conversation.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              {conversation.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>

            <div className="ml-3 flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <h3 className="font-medium text-gray-900 truncate">{conversation.name}</h3>
                <span className="text-xs text-gray-500">{conversation.timestamp}</span>
              </div>
              <p className="text-sm text-gray-600 truncate mt-1">{conversation.lastMessage}</p>
            </div>

            {conversation.unread > 0 && (
              <Badge variant="default" className="ml-2">
                {conversation.unread}
              </Badge>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
