'use client'

import { motion } from 'framer-motion'
import { Clock, Users, BookOpen, ArrowRight } from 'lucide-react'

interface MasterclassCard {
  id: number
  title: string
  date: string
  level: 'Beginner' | 'Advanced' | 'Bridal'
  price: number
  seatsLeft: number
}

const masterclasses: MasterclassCard[] = [
  {
    id: 1,
    title: 'Bridal Makeup Mastery',
    date: 'Jan 15, 2025',
    level: 'Advanced',
    price: 299,
    seatsLeft: 3,
  },
  {
    id: 2,
    title: 'Foundation & Contouring',
    date: 'Jan 22, 2025',
    level: 'Beginner',
    price: 199,
    seatsLeft: 5,
  },
  {
    id: 3,
    title: 'Bridal Hair & Makeup',
    date: 'Jan 29, 2025',
    level: 'Advanced',
    price: 349,
    seatsLeft: 2,
  },
  {
    id: 4,
    title: 'Eye Makeup Techniques',
    date: 'Feb 5, 2025',
    level: 'Beginner',
    price: 179,
    seatsLeft: 7,
  },
]

const levelColors = {
  Beginner: 'bg-secondary/20 text-secondary border-secondary/30',
  Advanced: 'bg-primary/20 text-primary border-primary/30',
  Bridal: 'bg-accent/20 text-accent border-accent/30',
}

export function MasterclassesSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/5 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Upcoming Masterclasses
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Enroll in our carefully curated classes designed for all skill levels
          </p>
        </motion.div>

        {/* Scrollable cards */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex gap-6 min-w-min md:grid md:grid-cols-4 md:gap-4">
            {masterclasses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group flex-shrink-0 w-80 md:w-full"
              >
                <div className="h-full glass rounded-2xl p-6 hover:border-primary/50 transition-colors duration-300">
                  {/* Level Badge */}
                  <div className="flex justify-between items-start mb-4">
                    <span className={`text-xs font-bold px-3 py-1 rounded-full border ${levelColors[course.level]}`}>
                      {course.level}
                    </span>
                    <span className="text-xs font-semibold text-accent">
                      ${course.price}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>

                  {/* Info */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-foreground/70 text-sm">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{course.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-foreground/70 text-sm">
                      <Users className="w-4 h-4 text-secondary" />
                      <span>
                        {course.seatsLeft === 1
                          ? 'Only 1 seat left'
                          : `Only ${course.seatsLeft} seats left`}
                      </span>
                    </div>
                  </div>

                  {/* Availability bar */}
                  <div className="mb-6">
                    <div className="h-2 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                        style={{
                          width: `${((15 - course.seatsLeft) / 15) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Button */}
                  <button className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group">
                    Book Now
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View all button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-primary text-primary font-semibold hover:bg-primary/10 transition-all duration-300">
            View All Classes
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
