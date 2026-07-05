'use client'

import { Search, Eye, Mail, Phone } from 'lucide-react'
import { useState } from 'react'

const students = [
  {
    id: 1,
    name: 'Asha Patel',
    email: 'asha@example.com',
    phone: '+880 1XXXXXXX',
    classesJoined: 2,
    totalSpent: 9500,
    joinDate: 'Nov 15, 2024',
  },
  {
    id: 2,
    name: 'Noor Khan',
    email: 'noor@example.com',
    phone: '+880 1XXXXXXX',
    classesJoined: 1,
    totalSpent: 3500,
    joinDate: 'Dec 1, 2024',
  },
  {
    id: 3,
    name: 'Priya Gupta',
    email: 'priya@example.com',
    phone: '+880 1XXXXXXX',
    classesJoined: 3,
    totalSpent: 12500,
    joinDate: 'Oct 20, 2024',
  },
  {
    id: 4,
    name: 'Zara Ahmed',
    email: 'zara@example.com',
    phone: '+880 1XXXXXXX',
    classesJoined: 1,
    totalSpent: 5000,
    joinDate: 'Dec 10, 2024',
  },
  {
    id: 5,
    name: 'Mina Roy',
    email: 'mina@example.com',
    phone: '+880 1XXXXXXX',
    classesJoined: 4,
    totalSpent: 20000,
    joinDate: 'Sep 5, 2024',
  },
]

export default function StudentsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Students</h1>
        <p className="text-white/60 text-sm mt-1">Manage and view all registered students</p>
      </div>

      {/* Search and Filter */}
      <div className="glass-saas p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search students by name or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all"
          />
        </div>
      </div>

      {/* Students Table */}
      <div className="glass-saas p-6 saas-glow">
        <h2 className="text-lg font-semibold text-white mb-4">Registered Students</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-4 px-4 font-semibold text-white/60">Name</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Contact</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Classes Joined</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Total Spent</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Join Date</th>
                <th className="text-left py-4 px-4 font-semibold text-white/60">Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 font-medium text-white">{student.name}</td>
                  <td className="py-4 px-4">
                    <div className="flex flex-col gap-1">
                      <a
                        href={`mailto:${student.email}`}
                        className="flex items-center gap-1 text-white/80 hover:text-purple-400 transition-colors"
                      >
                        <Mail className="w-3 h-3" />
                        <span className="text-xs">{student.email}</span>
                      </a>
                      <a
                        href={`tel:${student.phone}`}
                        className="flex items-center gap-1 text-white/80 hover:text-purple-400 transition-colors"
                      >
                        <Phone className="w-3 h-3" />
                        <span className="text-xs">{student.phone}</span>
                      </a>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-bold border border-purple-500/30">
                      {student.classesJoined}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-semibold text-pink-400">৳{student.totalSpent.toLocaleString()}</td>
                  <td className="py-4 px-4 text-white/80">{student.joinDate}</td>
                  <td className="py-4 px-4">
                    <button className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white/70">
                      <Eye className="w-4 h-4" />
                    </button>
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
