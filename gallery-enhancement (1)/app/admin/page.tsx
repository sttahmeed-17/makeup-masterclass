'use client'

import { KPICard } from '@/components/admin/kpi-card'
import { Calendar, Users, TrendingUp, CreditCard } from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

const bookingsTrendData = [
  { date: 'Mon', bookings: 12, revenue: 60000 },
  { date: 'Tue', bookings: 19, revenue: 95000 },
  { date: 'Wed', bookings: 15, revenue: 75000 },
  { date: 'Thu', bookings: 25, revenue: 125000 },
  { date: 'Fri', bookings: 22, revenue: 110000 },
  { date: 'Sat', bookings: 29, revenue: 145000 },
  { date: 'Sun', bookings: 18, revenue: 90000 },
]

const revenueData = [
  { class: 'Bridal', revenue: 450000 },
  { class: 'Party', revenue: 380000 },
  { class: 'Professional', revenue: 520000 },
  { class: 'Beginner', revenue: 290000 },
  { class: 'Advanced', revenue: 410000 },
]

const recentBookings = [
  {
    id: 1,
    student: 'Asha Patel',
    class: 'Bridal Makeup Masterclass',
    paymentStatus: 'completed',
    bookingStatus: 'confirmed',
    date: '2024-12-20',
  },
  {
    id: 2,
    student: 'Noor Khan',
    class: 'Party Makeup Techniques',
    paymentStatus: 'completed',
    bookingStatus: 'confirmed',
    date: '2024-12-19',
  },
  {
    id: 3,
    student: 'Priya Gupta',
    class: 'Professional MUA Training',
    paymentStatus: 'pending',
    bookingStatus: 'pending',
    date: '2024-12-18',
  },
  {
    id: 4,
    student: 'Zara Ahmed',
    class: 'Beginner Makeup Course',
    paymentStatus: 'completed',
    bookingStatus: 'confirmed',
    date: '2024-12-17',
  },
  {
    id: 5,
    student: 'Mina Roy',
    class: 'Bridal Makeup Masterclass',
    paymentStatus: 'failed',
    bookingStatus: 'cancelled',
    date: '2024-12-16',
  },
]

const statusBadgeColor = {
  completed: 'bg-green-500/20 text-green-400 border-green-500/30',
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  confirmed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  failed: 'bg-red-500/20 text-red-400 border-red-500/30',
  cancelled: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
}

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
        <p className="text-white/60 text-sm mt-1">Welcome back, Sophia. Here&apos;s your business overview.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total Bookings"
          value="247"
          icon={<Calendar className="w-6 h-6" />}
          trend={{ value: 12, label: 'this month' }}
          color="purple"
        />
        <KPICard
          title="Total Revenue"
          value="৳24.5L"
          icon={<CreditCard className="w-6 h-6" />}
          trend={{ value: 8, label: 'this month' }}
          color="pink"
        />
        <KPICard
          title="Active Students"
          value="523"
          icon={<Users className="w-6 h-6" />}
          trend={{ value: 15, label: 'increase' }}
          color="gold"
        />
        <KPICard
          title="Upcoming Classes"
          value="12"
          icon={<TrendingUp className="w-6 h-6" />}
          trend={{ value: 5, label: 'this week' }}
          color="blue"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bookings Trend */}
        <div className="glass-saas p-6 saas-glow">
          <h2 className="text-lg font-semibold text-white mb-4">Bookings Trend</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={bookingsTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis stroke="#ffffff60" style={{ fontSize: '12px' }} />
              <YAxis stroke="#ffffff60" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #ffffff20',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend wrapperStyle={{ color: '#fff' }} />
              <Line
                type="monotone"
                dataKey="bookings"
                stroke="#C084FC"
                strokeWidth={2}
                dot={{ fill: '#C084FC', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue Overview */}
        <div className="glass-saas p-6 saas-glow">
          <h2 className="text-lg font-semibold text-white mb-4">Revenue by Class</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis stroke="#ffffff60" style={{ fontSize: '12px' }} />
              <YAxis stroke="#ffffff60" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: '1px solid #ffffff20',
                  borderRadius: '8px',
                }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="revenue" fill="#F9A8D4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="glass-saas p-6 saas-glow">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold text-white">Recent Bookings</h2>
          <a href="/admin/bookings" className="text-purple-400 hover:text-purple-300 text-sm font-medium">
            View All →
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left py-3 px-4 text-white/60 text-sm font-medium">Student</th>
                <th className="text-left py-3 px-4 text-white/60 text-sm font-medium">Class</th>
                <th className="text-left py-3 px-4 text-white/60 text-sm font-medium">Payment</th>
                <th className="text-left py-3 px-4 text-white/60 text-sm font-medium">Status</th>
                <th className="text-left py-3 px-4 text-white/60 text-sm font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentBookings.map((booking) => (
                <tr key={booking.id} className="border-b border-white/5 hover:bg-white/5 transition-all">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                      <span className="text-white text-sm font-medium">{booking.student}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-white/80 text-sm">{booking.class}</td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${statusBadgeColor[booking.paymentStatus as keyof typeof statusBadgeColor]}`}>
                      {booking.paymentStatus.charAt(0).toUpperCase() + booking.paymentStatus.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${statusBadgeColor[booking.bookingStatus as keyof typeof statusBadgeColor]}`}>
                      {booking.bookingStatus.charAt(0).toUpperCase() + booking.bookingStatus.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 rounded text-xs bg-purple-500/20 text-purple-400 hover:bg-purple-500/30 transition-all border border-purple-500/30">
                        View
                      </button>
                      {booking.bookingStatus === 'pending' && (
                        <button className="px-3 py-1 rounded text-xs bg-green-500/20 text-green-400 hover:bg-green-500/30 transition-all border border-green-500/30">
                          Approve
                        </button>
                      )}
                    </div>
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
