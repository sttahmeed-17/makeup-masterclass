'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const dates = Array.from({ length: 42 }, (_, i) => i - 2)

const events = [
  { date: 15, title: 'Bridal Makeup', students: 12, color: 'purple' },
  { date: 18, title: 'Advanced Eye', students: 15, color: 'pink' },
  { date: 22, title: 'Party Makeup', students: 10, color: 'gold' },
  { date: 28, title: 'Makeup Artist Cert', students: 8, color: 'blue' },
]

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<number | null>(null)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Calendar</h1>
        <p className="text-white/60 text-sm mt-1">View your masterclass schedule</p>
      </div>

      {/* Calendar */}
      <div className="glass-saas p-8 saas-glow">
        {/* Header with Navigation */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">December 2024</h2>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/70 hover:text-white">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/70 hover:text-white">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {days.map((day) => (
            <div key={day} className="text-center py-2 text-sm font-semibold text-white/60">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-2">
          {dates.map((date, idx) => {
            const isCurrentMonth = date > 0 && date <= 31
            const event = events.find((e) => e.date === date)
            const isSelected = selectedDate === date

            return (
              <div
                key={idx}
                onClick={() => isCurrentMonth && setSelectedDate(date)}
                className={`aspect-square p-2 rounded-lg border transition-all cursor-pointer ${
                  isCurrentMonth
                    ? isSelected || event
                      ? 'bg-gradient-to-br from-purple-500/20 to-pink-500/10 border-purple-500/30'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                    : 'bg-white/5 border-white/5 text-white/30'
                }`}
              >
                {isCurrentMonth && date > 0 && (
                  <div className="h-full flex flex-col">
                    <p className="text-sm font-semibold text-white">{date}</p>
                    {event && (
                      <div className="mt-auto text-xs">
                        <p className="truncate font-medium text-purple-400">{event.title}</p>
                        <p className="text-purple-300/70">{event.students} students</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="glass-saas p-8 saas-glow space-y-6">
        <h2 className="text-xl font-bold text-white">Upcoming Classes</h2>
        <div className="space-y-3">
          {events.map((event, idx) => {
            const colorMap = {
              purple: 'bg-purple-500/20 border-purple-500/30 text-purple-400',
              pink: 'bg-pink-500/20 border-pink-500/30 text-pink-400',
              gold: 'bg-amber-500/20 border-amber-500/30 text-amber-400',
              blue: 'bg-blue-500/20 border-blue-500/30 text-blue-400',
            }
            return (
              <div
                key={idx}
                className={`flex items-center justify-between p-4 rounded-lg border hover:bg-white/10 transition-all ${colorMap[event.color as keyof typeof colorMap]}`}
              >
                <div>
                  <p className="font-semibold text-white">{event.title}</p>
                  <p className="text-sm text-white/60">December {event.date}, 2024</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-white">{event.students}</p>
                  <p className="text-xs text-white/60">enrolled</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
