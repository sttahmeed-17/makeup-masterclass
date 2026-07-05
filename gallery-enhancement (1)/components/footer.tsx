import Link from 'next/link'
import { Mail, Phone, MapPin, Star, Share2, Heart } from 'lucide-react'

const footerSections = [
  {
    title: 'Quick Links',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Schedule', href: '/schedule' },
      { label: 'Masterclass', href: '/masterclass' },
      { label: 'Gallery', href: '/gallery' },
    ],
  },
  {
    title: 'Academy',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Our Trainer', href: '#' },
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Blog', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Refund Policy', href: '#' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
]

const socialLinks = [
  { icon: Star, href: '#', label: 'Instagram' },
  { icon: Share2, href: '#', label: 'Facebook' },
  { icon: Heart, href: '#', label: 'Twitter' },
]

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-background to-primary/5 border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Branding Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-serif font-bold text-lg">M</span>
              </div>
              <span className="font-serif font-bold text-foreground">Makeup Masterclass</span>
            </div>
            <p className="text-foreground/60 text-sm leading-relaxed">
              Elevate your makeup artistry with our luxury masterclass training program.
            </p>
          </div>

          {/* Footer Links */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-foreground/60 text-sm hover:text-primary smooth-transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact & Social Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-primary/20 pt-8 mb-8">
          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-foreground/70 text-sm">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:info@makeupmasterclass.com" className="hover:text-primary smooth-transition">
                  info@makeupmaster.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-foreground/70 text-sm">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+1234567890" className="hover:text-primary smooth-transition">
                  +1 (234) 567-890
                </a>
              </div>
              <div className="flex items-center gap-3 text-foreground/70 text-sm">
                <MapPin className="w-5 h-5 text-primary" />
                <span>123 Beauty Avenue, Makeup City, USA</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
            <div className="flex gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center text-primary smooth-transition hover:scale-110"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-primary/20 pt-8 flex flex-col sm:flex-row justify-between items-center text-foreground/60 text-sm">
          <p>&copy; 2024 Makeup Masterclass Academy. All rights reserved.</p>
          <p className="mt-4 sm:mt-0">Designed with elegance for beauty professionals.</p>
        </div>
      </div>
    </footer>
  )
}
