'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    inquiryType: 'booking',
    message: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // Reset form
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      inquiryType: 'booking',
      message: '',
    })
  }

  const contactInfo = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat with us anytime',
      action: 'https://wa.me/8801XXXXXXXXX',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'info@makeupmaster.com',
      action: 'mailto:info@makeupmaster.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+880 1XXXX-XXXXX',
      action: 'tel:+88001XXXXXXXXX',
    },
    {
      icon: MapPin,
      label: 'Address',
      value: 'Dhaka, Bangladesh',
      action: '#',
    },
  ]

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="space-y-16">
            {/* Header */}
            <div className="text-center space-y-4">
              <h1 className="font-serif text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Get In Touch
              </h1>
              <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                Have questions about our masterclasses? We&apos;d love to hear from you. Reach out anytime!
              </p>
            </div>

            {/* Contact Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((info) => {
                const Icon = info.icon
                return (
                  <a
                    key={info.label}
                    href={info.action}
                    className="glass p-6 space-y-3 hover:shadow-2xl hover:scale-105 transition-all group"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-foreground/60 font-semibold">{info.label}</p>
                      <p className="text-foreground font-semibold">{info.value}</p>
                    </div>
                  </a>
                )
              })}
            </div>

            {/* Contact Form and Map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Form */}
              <div className="glass p-8 md:p-12">
                <h2 className="font-serif text-3xl font-bold text-foreground mb-8">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+880 1XX-XXXXXX"
                        className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Inquiry Type
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground focus:outline-none focus:border-primary transition-colors"
                    >
                      <option value="booking">Class Booking</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="corporate">Corporate Training</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Your message..."
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-primary transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold hover:shadow-lg transition-all hover:scale-105"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              </div>

              {/* Map & Info */}
              <div className="space-y-6">
                {/* Map Placeholder */}
                <div className="glass rounded-2xl overflow-hidden h-96 flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
                  <div className="text-center space-y-3">
                    <MapPin className="w-12 h-12 text-primary/50 mx-auto" />
                    <p className="text-foreground/70">Studio Location Map</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="glass p-8">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-6">Business Hours</h3>
                  <div className="space-y-3 text-foreground/70">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="font-semibold">10:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="font-semibold">10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="font-semibold">Closed</span>
                    </div>
                  </div>
                </div>

                {/* Quick Contact */}
                <a
                  href="https://wa.me/8801XXXXXXXXX?text=I have a question about the masterclass"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass p-6 flex items-center gap-4 hover:shadow-xl transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm text-foreground/60">Quick Response</p>
                    <p className="font-semibold text-foreground">Chat with us on WhatsApp</p>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
