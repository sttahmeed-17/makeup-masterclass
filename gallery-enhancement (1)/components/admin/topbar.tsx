'use client'

import { useState } from 'react'
import { Search, Bell, User, LogOut, Settings } from 'lucide-react'

export function AdminTopbar() {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="sticky top-0 z-30 bg-gradient-to-b from-slate-950/95 via-slate-900/90 to-transparent backdrop-blur-xl border-b border-white/10">
      <div className="px-6 py-4 flex items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              placeholder="Search bookings, students, classes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all text-sm"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Notifications */}
          <button className="relative p-2 hover:bg-white/10 rounded-lg transition-all text-white/60 hover:text-white group">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 px-4 py-2 hover:bg-white/10 rounded-lg transition-all text-white"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
                SR
              </div>
              <span className="text-sm font-medium hidden sm:inline">Sophia</span>
            </button>

            {/* Dropdown Menu */}
            {isProfileOpen && (
              <>
                <div
                  className="fixed inset-0"
                  onClick={() => setIsProfileOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-48 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-lg shadow-xl overflow-hidden z-50">
                  <div className="p-3 border-b border-white/10">
                    <p className="text-white font-medium text-sm">Sophia Rahman</p>
                    <p className="text-white/60 text-xs">Instructor & Admin</p>
                  </div>
                  <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-white/10 transition-all text-white/80 hover:text-white text-sm border-b border-white/10">
                    <User className="w-4 h-4" />
                    Profile
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-white/10 transition-all text-white/80 hover:text-white text-sm border-b border-white/10">
                    <Settings className="w-4 h-4" />
                    Settings
                  </button>
                  <button className="w-full flex items-center gap-3 px-4 py-2 hover:bg-red-500/20 transition-all text-red-400 hover:text-red-300 text-sm">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
