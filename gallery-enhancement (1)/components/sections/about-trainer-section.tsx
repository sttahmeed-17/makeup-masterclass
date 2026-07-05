'use client'

import { motion } from 'framer-motion'
import { Award, Users, Sparkles } from 'lucide-react'

const stats = [
  { icon: Award, label: '5+ Years Experience', value: 'Industry Expert' },
  { icon: Users, label: '500+ Students', value: 'Happy Graduates' },
  { icon: Sparkles, label: 'Bridal Specialist', value: 'Certified Professional' },
]

export function AboutTrainerSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-secondary/5 to-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative h-96 md:h-[500px]"
          >
            {/* Circular glow border */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/20 blur-2xl" />

            {/* Image card */}
            <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-primary/40 bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/20 flex items-center justify-center backdrop-blur-xl">
              <div className="text-center">
                <Sparkles className="w-20 h-20 text-primary/40 mx-auto mb-4" />
                <p className="text-foreground/40 font-serif text-lg">Professional Trainer</p>
              </div>
            </div>

            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -left-6 glass rounded-2xl p-4 w-32"
            >
              <p className="text-sm font-bold text-primary">Industry</p>
              <p className="text-xs text-foreground/60">Leader</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: 0.5 }}
              className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 w-32"
            >
              <p className="text-sm font-bold text-secondary">Expert</p>
              <p className="text-xs text-foreground/60">Certified</p>
            </motion.div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
                Meet Your Trainer
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-primary to-secondary rounded-full" />
            </div>

            <p className="text-lg text-foreground/70 leading-relaxed">
              With over 5 years of professional experience in luxury beauty and makeup artistry, I&apos;ve had the privilege of working with top brands, celebrities, and beauty enthusiasts from around the world. My passion is sharing the techniques and knowledge that have shaped my career.
            </p>

            <p className="text-lg text-foreground/70 leading-relaxed">
              Every masterclass I offer is designed to provide hands-on training with real-world applications. Whether you&apos;re just starting your makeup journey or looking to refine your professional skills, I&apos;m here to guide you to success.
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass rounded-xl p-4 text-center hover:border-primary/50 transition-colors"
                  >
                    <Icon className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-xs font-bold text-foreground/80">
                      {stat.label}
                    </p>
                    <p className="text-xs text-foreground/60 mt-1">
                      {stat.value}
                    </p>
                  </motion.div>
                )
              })}
            </div>

            {/* CTA */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-xl transition-all duration-300"
            >
              Learn More About Me
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
