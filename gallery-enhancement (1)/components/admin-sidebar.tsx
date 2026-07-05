'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Calendar,
  BookOpen,
  CreditCard,
  Users,
  Settings,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/admin' },
  { icon: BookOpen, label: 'Masterclasses', href: '/admin/masterclasses' },
  { icon: Calendar, label: 'Bookings', href: '/admin/bookings' },
  { icon: CreditCard, label: 'Payments', href: '/admin/payments' },
  { icon: Users, label: 'Students', href: '/admin/students' },
  { icon: Calendar, label: 'Calendar', href: '/admin/calendar' },
  { icon: Settings, label: 'Settings', href: '/admin/settings' },
]

export function AdminSidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-6 left-6 z-50 p-2 rounded-lg glass hover:bg-white/20"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-black/80 to-black/60 backdrop-blur-lg border-r border-white/10 z-40 transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 space-y-8">
          {/* Logo */}
          <Link href="/admin" className="block">
            <div className="text-2xl font-serif font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Admin
            </div>
            <p className="text-xs text-foreground/50 mt-1">Makeup Masterclass</p>
          </Link>

          {/* Navigation */}
          <nav className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                      : 'text-foreground/70 hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Footer */}
        <div className="absolute bottom-6 left-6 right-6 space-y-2 text-xs text-foreground/50 border-t border-white/10 pt-4">
          <p>Logged in as:</p>
          <p className="font-semibold text-foreground/70">Sophia Rahman</p>
        </div>
      </aside>
    </>
  )
}
