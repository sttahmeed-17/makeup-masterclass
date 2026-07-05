'use client'

import { Plus, Edit2, Trash2, Users } from 'lucide-react'
import { useState } from 'react'

const masterclasses = [
  {
    id: 1,
    title: 'Bridal Makeup Masterclass',
    date: 'Dec 15, 2024',
    time: '10:00 AM',
    level: 'Beginner',
    price: '৳5,000',
    seats: { total: 15, booked: 12 },
  },
  {
    id: 2,
    title: 'Advanced Eye Makeup Techniques',
    date: 'Dec 18, 2024',
    time: '2:00 PM',
    level: 'Advanced',
    price: '৳3,500',
    seats: { total: 20, booked: 8 },
  },
  {
    id: 3,
    title: 'Party Makeup Masterclass',
    date: 'Dec 22, 2024',
    time: '11:00 AM',
    level: 'Beginner',
    price: '৳4,500',
    seats: { total: 15, booked: 15 },
  },
  {
    id: 4,
    title: 'Professional MUA Certification',
    date: 'Jan 5, 2025',
    time: '9:00 AM',
    level: 'Advanced',
    price: '৳12,000',
    seats: { total: 10, booked: 8 },
  },
]

const levelColors = {
  Beginner: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Advanced: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  Bridal: 'bg-pink-500/20 text-pink-400 border-pink-500/30',
}

export default function MasterclassesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Masterclasses</h1>
          <p className="text-white/60 text-sm mt-1">Manage your makeup masterclass programs</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
        >
          <Plus className="w-5 h-5" />
          Create New Class
        </button>
      </div>

      {/* Grid View */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {masterclasses.map((cls) => {
          const occupancyPercent = (cls.seats.booked / cls.seats.total) * 100
          return (
            <div key={cls.id} className="glass-saas p-6 saas-glow space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">{cls.title}</h3>
                  <div className="flex items-center gap-3 text-white/60 text-sm">
                    <span>{cls.date}</span>
                    <span>·</span>
                    <span>{cls.time}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${levelColors[cls.level as keyof typeof levelColors]}`}>
                  {cls.level}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-white/80">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">
                      {cls.seats.booked} / {cls.seats.total} seats
                    </span>
                  </div>
                  <span className="text-lg font-bold text-white">{cls.price}</span>
                </div>

                {/* Seat Progress Bar */}
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
                    style={{ width: `${occupancyPercent}%` }}
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-2 border-t border-white/10">
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-white/80 hover:text-white transition-all border border-white/10">
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-red-500/10 hover:bg-red-500/20 rounded-lg text-red-400 hover:text-red-300 transition-all border border-red-500/20">
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsModalOpen(false)}
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="glass-saas max-w-md w-full p-6 space-y-4">
              <h2 className="text-2xl font-bold text-white">Create New Masterclass</h2>
              <p className="text-white/60 text-sm">Add a new masterclass to your schedule</p>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Class Title"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all"
                />
                <input
                  type="date"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all"
                />
                <input
                  type="number"
                  placeholder="Price"
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/15 transition-all"
                />
              </div>
              <div className="flex gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-all"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
