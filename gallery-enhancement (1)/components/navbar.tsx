'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/schedule', label: 'Schedule' },
  { href: '/masterclass', label: 'Masterclass' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/testimonials', label: 'Testimonials' },
  { href: '/booking', label: 'Booking' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 glass backdrop-blur-xl border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 smooth-transition hover:opacity-80"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-serif font-bold text-lg">M</span>
            </div>
            <span className="hidden sm:inline font-serif font-bold text-lg text-foreground">
              Makeup Masterclass
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium smooth-transition ${
                    isActive
                      ? 'bg-primary/20 text-primary font-semibold'
                      : 'text-foreground/70 hover:text-primary hover:bg-primary/10'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Admin Login & CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/admin/login"
              className="text-sm text-foreground/70 hover:text-primary smooth-transition"
            >
              Admin Login
            </Link>
            <button className="button-luxury bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/30">
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-primary/10 smooth-transition"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium smooth-transition ${
                    isActive
                      ? 'bg-primary/20 text-primary font-semibold'
                      : 'text-foreground/70 hover:text-primary hover:bg-primary/10'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              )
            })}
            <Link
              href="/admin/login"
              className="block px-4 py-3 text-sm text-foreground/70 hover:text-primary smooth-transition"
              onClick={() => setIsOpen(false)}
            >
              Admin Login
            </Link>
            <button className="w-full mt-4 button-luxury bg-gradient-to-r from-primary to-secondary text-white">
              Book Now
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
