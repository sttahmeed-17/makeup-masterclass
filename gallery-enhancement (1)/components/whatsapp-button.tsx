'use client'

import { MessageCircle } from 'lucide-react'
import { useState, useEffect } from 'react'

export function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Show button after a short delay to enhance UX
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {isVisible && (
        <button
          onClick={() => {
            window.open('https://wa.me/1234567890', '_blank')
          }}
          aria-label="Chat on WhatsApp"
          className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-2xl hover:shadow-primary/40 smooth-transition hover:scale-110 active:scale-95 flex items-center justify-center group animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute right-full mr-3 px-3 py-2 bg-foreground text-background text-sm font-semibold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 smooth-transition pointer-events-none">
            Chat with us!
          </span>
        </button>
      )}
    </>
  )
}
