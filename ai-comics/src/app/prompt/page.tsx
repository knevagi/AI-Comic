'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ComicCraftAPI, convertMessagesForAPI, createAIMessage, ChatMessage } from '@/lib/api'

// Use the imported ChatMessage interface instead of local Message interface

interface Conversation {
  id: string
  title: string
  messages: ChatMessage[]
  lastUpdated: Date
}

export default function PromptPage() {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: 'Space Adventure Comic',
      messages: [
        {
          id: '1',
          content: 'I want to create a comic about a space adventure with aliens',
          type: 'user',
          timestamp: new Date('2024-01-15T10:30:00')
        },
        {
          id: '2',
          content: 'That sounds like an amazing adventure! Let me help you create a space comic. What kind of main character would you like? A brave astronaut, a curious robot, or maybe a friendly alien explorer?',
          type: 'assistant',
          timestamp: new Date('2024-01-15T10:30:30')
        }
      ],
      lastUpdated: new Date('2024-01-15T10:30:30')
    },
    {
      id: '2',
      title: 'Magical Forest Story',
      messages: [
        {
          id: '3',
          content: 'Can you help me make a story about magical creatures in a forest?',
          type: 'user',
          timestamp: new Date('2024-01-14T15:20:00')
        }
      ],
      lastUpdated: new Date('2024-01-14T15:20:00')
    }
  ])

  const [currentConversation, setCurrentConversation] = useState<string>(conversations[0]?.id || '')
  const [inputMessage, setInputMessage] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const currentChat = conversations.find(conv => conv.id === currentConversation)

  const createNewConversation = () => {
    const newConv: Conversation = {
      id: Date.now().toString(),
      title: 'New Comic Story',
      messages: [],
      lastUpdated: new Date()
    }
    setConversations([newConv, ...conversations])
    setCurrentConversation(newConv.id)
  }

  const sendMessage = async () => {
    if (!inputMessage.trim() || !currentConversation || isLoading) return

    setIsLoading(true)

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputMessage,
      type: 'user',
      timestamp: new Date()
    }

    // Add user message immediately
    setConversations(convs => 
      convs.map(conv => 
        conv.id === currentConversation
          ? {
              ...conv,
              messages: [...conv.messages, newMessage],
              lastUpdated: new Date(),
              title: conv.messages.length === 0 ? inputMessage.slice(0, 30) + '...' : conv.title
            }
          : conv
      )
    )

    const currentMessage = inputMessage
    setInputMessage('')

    try {
      // Get current conversation for API call
      const currentConv = conversations.find(conv => conv.id === currentConversation)
      const conversationHistory = currentConv ? [...currentConv.messages, newMessage] : [newMessage]

      // Call the API
      const response = await ComicCraftAPI.sendMessage({
        message: currentMessage,
        conversation_history: convertMessagesForAPI(conversationHistory)
      })

      // Create AI response message
      const aiResponse = createAIMessage(response.response)

      // Add AI response to conversation
      setConversations(convs => 
        convs.map(conv => 
          conv.id === currentConversation
            ? {
                ...conv,
                messages: [...conv.messages, aiResponse],
                lastUpdated: new Date()
              }
            : conv
        )
      )

    } catch (error) {
      console.error('Failed to send message:', error)
      
      // Add error message
      const errorResponse = createAIMessage(
        "I'm sorry, I'm having trouble connecting right now. Please check your internet connection and try again!"
      )

      setConversations(convs => 
        convs.map(conv => 
          conv.id === currentConversation
            ? {
                ...conv,
                messages: [...conv.messages, errorResponse],
                lastUpdated: new Date()
              }
            : conv
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex h-screen bg-white">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-300 overflow-hidden bg-gradient-to-b from-gray-50 to-purple-50 border-r border-purple-200/30`}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-4 border-b border-purple-200/30">
            <div className="flex items-center justify-between mb-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-sky-400 to-purple-400 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                  </svg>
                </div>
                <span className="font-playful text-lg font-bold gradient-text">ComicCraft</span>
              </Link>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-purple-100 rounded-lg transition-colors"
              >
                <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <button
              onClick={createNewConversation}
              className="w-full bg-gradient-to-r from-sky-400 to-purple-400 text-white px-6 py-3 rounded-xl font-rounded font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>New Comic Story</span>
            </button>
          </div>

          {/* Conversation History */}
          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="font-rounded font-semibold text-gray-800 mb-4 text-sm uppercase tracking-wide">Recent Stories</h3>
            <div className="space-y-2">
              {conversations.map((conversation) => (
                <button
                  key={conversation.id}
                  onClick={() => setCurrentConversation(conversation.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all ${
                    currentConversation === conversation.id
                      ? 'bg-gradient-to-r from-sky-100 to-purple-100 border-2 border-sky-300'
                      : 'bg-white/50 hover:bg-white border-2 border-transparent hover:border-purple-200'
                  }`}
                >
                  <div className="font-clean font-medium text-gray-800 text-sm truncate mb-1">
                    {conversation.title}
                  </div>
                  <div className="text-xs text-gray-500">
                    {conversation.lastUpdated.toLocaleDateString()}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-purple-200/30 p-4 bg-white/90 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {!sidebarOpen && (
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="p-2.5 hover:bg-purple-100 rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              )}
              <div>
                <h1 className="font-playful text-xl font-bold text-gray-800">
                  {currentChat?.title || 'Comic Story Creator'}
                </h1>
                <p className="font-clean text-sm text-gray-600">Let's create amazing comics together!</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-green-100 to-sky-100 px-3 py-1 rounded-full">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="font-clean text-xs text-green-700 font-medium">AI Assistant Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 bg-gradient-to-br from-sky-50/30 to-purple-50/30">
          <div className="max-w-4xl mx-auto space-y-6">
            {!currentChat?.messages.length ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-300 to-orange-300 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-3xl">✨</span>
                </div>
                <h2 className="font-playful text-2xl font-bold text-gray-800 mb-2">Ready to Create Magic?</h2>
                <p className="font-clean text-gray-600 mb-6">Tell me what kind of comic story you'd like to create!</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  <button 
                    onClick={() => setInputMessage("I want to create a comic about a brave princess who goes on adventures")}
                    className="bg-white p-6 rounded-xl card-shadow hover:shadow-lg transition-all text-left border-2 border-transparent hover:border-pink-300 hover:transform hover:scale-105"
                  >
                    <div className="text-3xl mb-3">👸</div>
                    <div className="font-rounded font-semibold text-gray-800 mb-2">Princess Adventure</div>
                    <div className="font-clean text-sm text-gray-600">Brave princesses and magical quests</div>
                  </button>
                  <button 
                    onClick={() => setInputMessage("I want to make a comic about animals who can talk and go to school")}
                    className="bg-white p-6 rounded-xl card-shadow hover:shadow-lg transition-all text-left border-2 border-transparent hover:border-green-300 hover:transform hover:scale-105"
                  >
                    <div className="text-3xl mb-3">🐾</div>
                    <div className="font-rounded font-semibold text-gray-800 mb-2">Animal School</div>
                    <div className="font-clean text-sm text-gray-600">Talking animals and fun learning</div>
                  </button>
                  <button 
                    onClick={() => setInputMessage("Can you help me create a comic about exploring space and meeting aliens?")}
                    className="bg-white p-6 rounded-xl card-shadow hover:shadow-lg transition-all text-left border-2 border-transparent hover:border-purple-300 hover:transform hover:scale-105"
                  >
                    <div className="text-3xl mb-3">🚀</div>
                    <div className="font-rounded font-semibold text-gray-800 mb-2">Space Explorer</div>
                    <div className="font-clean text-sm text-gray-600">Rockets, planets, and friendly aliens</div>
                  </button>
                  <button 
                    onClick={() => setInputMessage("I want to make a comic about superheroes who help people in the city")}
                    className="bg-white p-6 rounded-xl card-shadow hover:shadow-lg transition-all text-left border-2 border-transparent hover:border-sky-300 hover:transform hover:scale-105"
                  >
                    <div className="text-3xl mb-3">🦸</div>
                    <div className="font-rounded font-semibold text-gray-800 mb-2">Super Heroes</div>
                    <div className="font-clean text-sm text-gray-600">Save the day with amazing powers</div>
                  </button>
                </div>
              </div>
            ) : (
              currentChat?.messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} mb-4`}
                >
                  <div className={`flex items-start space-x-3 max-w-[85%] ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`w-10 h-10 bg-gradient-to-br rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${
                      message.type === 'assistant' 
                        ? 'from-sky-400 to-purple-400' 
                        : 'from-yellow-300 to-orange-300'
                    }`}>
                      <span className="text-white text-sm">
                        {message.type === 'assistant' ? '🎨' : '👤'}
                      </span>
                    </div>
                    <div
                      className={`px-4 py-3 rounded-2xl shadow-sm ${
                        message.type === 'user'
                          ? 'bg-gradient-to-r from-sky-400 to-purple-400 text-white rounded-br-md'
                          : 'bg-white border border-purple-200/40 text-gray-800 rounded-bl-md'
                      }`}
                    >
                      <div className="font-clean text-base leading-relaxed whitespace-pre-wrap">
                        {message.content}
                      </div>
                      <div
                        className={`text-xs mt-2 opacity-70 ${
                          message.type === 'user' ? 'text-white/80' : 'text-gray-500'
                        }`}
                      >
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Input Area */}
        <div className="border-t border-purple-200/30 p-6 bg-white/95 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-end gap-4">
              <div className="flex-1 relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Tell me about the comic story you want to create..."
                  className="w-full px-5 py-4 pr-28 border-2 border-purple-200/60 rounded-2xl font-clean text-base text-gray-800 placeholder-gray-500 resize-none focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-200/40 transition-all min-h-[64px] max-h-[160px] shadow-sm"
                  rows={1}
                />
                <div className="absolute bottom-4 right-4 text-xs text-gray-400 font-clean pointer-events-none">
                  Press Enter to send
                </div>
              </div>
              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className="bg-gradient-to-r from-sky-400 to-purple-400 text-white p-4 rounded-2xl hover:shadow-lg hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center w-16 h-16 flex-shrink-0"
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
