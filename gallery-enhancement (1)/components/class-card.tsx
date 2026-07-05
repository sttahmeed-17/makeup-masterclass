'use client'

import Link from 'next/link'
import { Calendar, MapPin, Users } from 'lucide-react'

interface ClassCardProps {
  id: string
  title: string
  date: string
  time: string
  level: 'Beginner' | 'Advanced' | 'Bridal'
  location: string
  price: number
  seatsTotal: number
  seatsAvailable: number
  mode: 'Online' | 'Offline'
}

export function ClassCard({
  id,
  title,
  date,
  time,
  level,
  location,
  price,
  seatsTotal,
  seatsAvailable,
  mode,
}: ClassCardProps) {
  const seatsUsed = seatsTotal - seatsAvailable
  const seatsPercentage = (seatsUsed / seatsTotal) * 100
  const statusText =
    seatsAvailable === 0
      ? 'Full'
      : seatsAvailable <= 3
        ? 'Filling Fast'
        : 'Available'

  const levelColors = {
    Beginner: 'from-blue-500 to-cyan-500',
    Advanced: 'from-purple-500 to-pink-500',
    Bridal: 'from-pink-500 to-rose-500',
  }

  return (
    <div className="glass p-6 hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
      <div className="space-y-4">
        {/* Header with Level Badge */}
        <div className="flex items-start justify-between">
          <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className={`bg-gradient-to-r ${levelColors[level]} px-3 py-1 rounded-full text-xs font-bold text-white`}>
            {level}
          </div>
        </div>

        {/* Date and Time */}
        <div className="flex items-center gap-2 text-sm text-foreground/70">
          <Calendar className="w-4 h-4" />
          <span>
            {date} at {time}
          </span>
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-foreground/70">
          <MapPin className="w-4 h-4" />
          <span>
            {location} ({mode})
          </span>
        </div>

        {/* Seats Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-foreground/70">
              <Users className="w-4 h-4" />
              <span>
                {seatsAvailable} of {seatsTotal} seats
              </span>
            </div>
            <span
              className={`text-xs font-bold ${
                statusText === 'Full'
                  ? 'text-red-400'
                  : statusText === 'Filling Fast'
                    ? 'text-yellow-400'
                    : 'text-green-400'
              }`}
            >
              {statusText}
            </span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-300"
              style={{ width: `${seatsPercentage}%` }}
            />
          </div>
        </div>

        {/* Price and Actions */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">৳{price.toLocaleString()}</div>
          <div className="flex gap-2">
            <Link
              href={`/masterclass?id=${id}`}
              className="px-4 py-2 rounded-full bg-white/10 text-foreground text-sm font-semibold hover:bg-white/20 transition-all"
            >
              View Details
            </Link>
            <Link
              href={`/booking?classId=${id}`}
              className="px-4 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:shadow-lg transition-all"
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
