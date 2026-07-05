'use client'

import Link from 'next/link'
import { MessageCircle, Clock } from 'lucide-react'

interface MasterclassSidebarProps {
  price: number
  seatsAvailable: number
  seatsTotal: number
  classId: string
}

export function MasterclassSidebar({
  price,
  seatsAvailable,
  seatsTotal,
  classId,
}: MasterclassSidebarProps) {
  const seatsUsed = seatsTotal - seatsAvailable
  const seatsPercentage = (seatsUsed / seatsTotal) * 100

  return (
    <div className="sticky top-24 space-y-4">
      {/* Price Card */}
      <div className="glass p-6 space-y-4">
        <h3 className="text-sm font-semibold text-foreground/70">PRICE</h3>
        <div className="text-4xl font-bold text-primary">৳{price.toLocaleString()}</div>

        {/* Enrollment Button */}
        <Link
          href={`/booking?classId=${classId}`}
          className="w-full block text-center px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-2xl transition-all hover:scale-105"
        >
          Enroll Now
        </Link>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/8801XXXXXXXXX?text=I want to book this masterclass"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 font-semibold hover:bg-green-500/30 transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          WhatsApp Us
        </a>
      </div>

      {/* Seats Card */}
      <div className="glass p-6 space-y-4">
        <h3 className="text-sm font-semibold text-foreground/70">AVAILABILITY</h3>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-foreground/70">Seats Available</span>
            <span className="font-bold text-primary">{seatsAvailable} Left</span>
          </div>
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent to-primary transition-all duration-500"
              style={{ width: `${100 - seatsPercentage}%` }}
            />
          </div>
          <p className="text-xs text-foreground/50">
            {seatsUsed} out of {seatsTotal} seats filled
          </p>
        </div>
      </div>

      {/* Class Info Card */}
      <div className="glass p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-primary" />
          <span className="text-foreground/70">
            <strong>Duration:</strong> 4 hours per session
          </span>
        </div>
        <div className="text-sm text-foreground/70">
          <strong>Certificate:</strong> Professional completion certificate included
        </div>
      </div>
    </div>
  )
}
