'use client'

import { CheckCircle, X, Eye, Search } from 'lucide-react'
import { useState } from 'react'

const bookings = [
  {
    id: 1,
    studentName: 'Asha Patel',
    phone: '+880 1XXXXXXX',
    email: 'asha@example.com',
    class: 'Bridal Makeup Masterclass',
    date: 'Dec 15, 2024',
    paymentStatus: 'Verified',
    bookingStatus: 'Confirmed',
  },
  {
    id: 2,
    studentName: 'Noor Khan',
    phone: '+880 1XXXXXXX',
    email: 'noor@example.com',
    class: 'Advanced Eye Makeup',
    date: 'Dec 18, 2024',
    paymentStatus: 'Pending',
    bookingStatus: 'Waiting',
  },
  {
    id: 3,
    studentName: 'Priya Gupta',
    phone: '+880 1XXXXXXX',
    email: 'priya@example.com',
    class: 'Party Makeup Masterclass',
    date: 'Dec 22, 2024',
    paymentStatus: 'Verified',
    bookingStatus: 'Confirmed',
  },
  {
    id: 4,
    studentName: 'Zara Ahmed',
    phone: '+880 1XXXXXXX',
    email: 'zara@example.com',
    class: 'Bridal Makeup Masterclass',
    date: 'Dec 15, 2024',
    paymentStatus: 'Rejected',
    bookingStatus: 'Cancelled',
  },
]

export default function BookingsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Bookings Management</h1>
        <p className="text-white/60 text-sm mt-1">View and manage all student bookings</p>
      </div>

      {/* Search and Filters */}
      <div className="glass-saas p-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search by student name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all text-sm"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {['All', 'Confirmed', 'Pending', 'Cancelled'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20'
                  : 'bg-white/5 text-white/80 hover:bg-white/10 border border-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="glass-saas p-6 saas-glow">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 font-semibold text-white/60">Student</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Contact</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Class</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Payment</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Booking Status</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4">
                    <p className="font-medium text-white">{booking.studentName}</p>
                  </td>
                  <td className="py-4 px-4">
                    <div className="text-white/80 text-xs space-y-1">
                      <p>{booking.phone}</p>
                      <p className="text-white/50">{booking.email}</p>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-white/80">
                    <div className="text-sm">{booking.class}</div>
                    <div className="text-xs text-white/50">{booking.date}</div>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        booking.paymentStatus === 'Verified'
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : booking.paymentStatus === 'Pending'
                            ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                            : 'bg-red-500/20 text-red-400 border-red-500/30'
                      }`}
                    >
                      {booking.paymentStatus}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        booking.bookingStatus === 'Confirmed'
                          ? 'bg-blue-500/20 text-blue-400 border-blue-500/30'
                          : booking.bookingStatus === 'Waiting'
                            ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                            : 'bg-red-500/20 text-red-400 border-red-500/30'
                      }`}
                    >
                      {booking.bookingStatus}
                    </span>
                  </td>
                  <td className="py-4 px-4 flex gap-2">
                    <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/70">
                      <Eye className="w-4 h-4" />
                    </button>
                    {booking.bookingStatus === 'Waiting' && (
                      <>
                        <button className="p-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 transition-colors text-green-400">
                          <CheckCircle className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-lg bg-red-500/20 hover:bg-red-500/30 transition-colors text-red-400">
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
