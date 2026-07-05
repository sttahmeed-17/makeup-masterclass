'use client'

import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { useState } from 'react'

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  rating: number
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Professional Makeup Artist',
    content:
      'This masterclass transformed my makeup skills completely. The hands-on training and personalized feedback were exactly what I needed to elevate my career.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Emily Rodriguez',
    role: 'Beauty Enthusiast',
    content:
      'I came in as a complete beginner and walked out feeling confident and equipped with professional-level techniques. Highly recommended!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Jessica Lee',
    role: 'Bridal Makeup Specialist',
    content:
      'The bridal masterclass was incredible. I learned techniques that I now use in all my wedding bookings. Best investment in my business!',
    rating: 5,
  },
  {
    id: 4,
    name: 'Amanda Chen',
    role: 'Makeup Artist',
    content:
      'Small class sizes and personalized attention made all the difference. I would definitely recommend this to anyone serious about makeup artistry.',
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentIndex]

  return (
    <section className="py-24 bg-gradient-to-b from-accent/5 to-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Student Success Stories
          </h2>
          <p className="text-lg text-foreground/60">
            Hear from our talented graduates
          </p>
        </motion.div>

        {/* Testimonial Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="glass rounded-3xl p-8 md:p-12 min-h-72">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent text-accent"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed italic">
                "{current.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                {/* Avatar placeholder */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-secondary/20 border border-primary/30 flex items-center justify-center">
                  <span className="text-lg font-bold text-primary">
                    {current.name.charAt(0)}
                  </span>
                </div>

                {/* Author info */}
                <div>
                  <p className="font-semibold text-foreground">
                    {current.name}
                  </p>
                  <p className="text-sm text-foreground/60">
                    {current.role}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              className="p-3 rounded-full border-2 border-primary text-primary hover:bg-primary/10 transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </motion.button>

            {/* Indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-primary w-8'
                      : 'bg-border w-2'
                  }`}
                  whileHover={{ scale: 1.2 }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="p-3 rounded-full border-2 border-secondary text-secondary hover:bg-secondary/10 transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </motion.button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-4 mt-16"
        >
          <div className="glass rounded-xl p-6 text-center">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              500+
            </p>
            <p className="text-sm text-foreground/60 mt-2">Happy Students</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
              4.9/5
            </p>
            <p className="text-sm text-foreground/60 mt-2">Average Rating</p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              98%
            </p>
            <p className="text-sm text-foreground/60 mt-2">Success Rate</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
