'use client'

import { useState } from 'react'
import { MessageCircle, X, Send, Plus } from 'lucide-react'

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<{ type: 'bot' | 'user'; text: string }[]>([
    {
      type: 'bot',
      text: 'Hi! I\'m your Makeup Masterclass assistant. How can I help you today?',
    },
  ])
  const [inputValue, setInputValue] = useState('')

  const quickReplies = [
    'Show classes',
    'How to book?',
    'Pricing info',
    'Contact support',
  ]

  const handleQuickReply = (reply: string) => {
    setMessages((prev) => [...prev, { type: 'user', text: reply }])
    // Simulate bot response
    setTimeout(() => {
      const responses: Record<string, string> = {
        'Show classes':
          'We have Bridal Makeup, Advanced Eye Makeup, and Party Makeup masterclasses. Click "View Schedule" to see all options!',
        'How to book?':
          'Visit our Schedule page, select a class, and follow our 5-step booking process. Payment can be made via bKash or Nagad.',
        'Pricing info':
          'Our classes range from ৳2,500 for beginner online classes to ৳12,000 for advanced certification programs.',
        'Contact support':
          'You can reach us via WhatsApp, email, or phone. Would you like our contact details?',
      }
      setMessages((prev) => [
        ...prev,
        {
          type: 'bot',
          text: responses[reply] || 'I\'m here to help! What else would you like to know?',
        },
      ])
    }, 500)
  }

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    setMessages((prev) => [...prev, { type: 'user', text: inputValue }])
    setInputValue('')

    // Simulate bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          type: 'bot',
          text: 'Thanks for your message! For detailed assistance, please contact us via WhatsApp or email. Our team will respond within 1 hour.',
        },
      ])
    }, 500)
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-2xl hover:shadow-3xl hover:scale-110 transition-all flex items-center justify-center"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 z-40 w-96 h-[600px] rounded-2xl glass border border-white/20 shadow-2xl flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-primary to-secondary p-6 space-y-2">
            <h3 className="font-serif text-xl font-bold text-white">Makeup Masterclass Assistant</h3>
            <p className="text-white/80 text-sm">Ask me anything about our classes!</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.type === 'user'
                      ? 'bg-primary text-white rounded-br-none'
                      : 'bg-white/10 text-foreground rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Replies */}
          {messages.length === 1 && (
            <div className="px-4 py-3 space-y-2 border-t border-white/10">
              <p className="text-xs text-foreground/60 font-semibold">Quick questions:</p>
              <div className="grid grid-cols-2 gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => handleQuickReply(reply)}
                    className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-foreground text-sm font-medium transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors text-sm"
            />
            <button
              type="submit"
              className="w-10 h-10 rounded-lg bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg transition-all flex items-center justify-center"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
