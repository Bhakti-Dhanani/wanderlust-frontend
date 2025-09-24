"use client"

import { useState } from "react"
import { ConversationList } from "./conversation-list"
import { ChatWindow } from "./chat-window"

export function ChatInterface() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>("1")

  return (
    <div className="flex h-screen">
      <div className="w-80 border-r bg-white">
        <ConversationList selectedConversation={selectedConversation} onSelectConversation={setSelectedConversation} />
      </div>
      <div className="flex-1">
        {selectedConversation ? (
          <ChatWindow conversationId={selectedConversation} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Select a conversation to start messaging
          </div>
        )}
      </div>
    </div>
  )
}
