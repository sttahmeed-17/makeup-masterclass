'use client'

import { motion } from 'framer-motion'
import { Users, Zap, Trophy, Palette, Briefcase } from 'lucide-react'

interface FeatureCard {
  icon: React.ReactNode
  title: string
  description: string
}

const features: FeatureCard[] = [
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Hands-On Professional Training',
    description:
      'Learn directly from an industry expert with real-world techniques used in professional makeup artistry.',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Small Batch Learning',
    description:
      'Intimate class sizes ensure personalized attention and guidance throughout your learning journey.',
  },
  {
    icon: <Trophy className="w-8 h-8" />,
    title: 'Industry-Level Techniques',
    description:
      'Master the same techniques used by professional makeup artists and certified beauty professionals.',
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: 'Real Client Practice',
    description:
      'Work with actual clients and real-world scenarios to build confidence and practical experience.',
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: 'Career-Ready Skills',
    description:
      'Gain the expertise needed to launch a successful career as a makeup artist or beauty professional.',
  },
]

export function WhyChooseSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-background via-accent/5 to-background relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Why Choose Our Masterclass?
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Everything you need to excel as a professional makeup artist
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          {features.slice(0, 4).map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="glass rounded-2xl p-6 h-full hover:border-primary/50 transition-all duration-300">
                {/* Icon with glow */}
                <div className="relative mb-4 w-12 h-12">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/40 to-secondary/30 rounded-lg blur-xl group-hover:from-primary/60 group-hover:to-secondary/50 transition-all duration-300" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/10 rounded-lg flex items-center justify-center text-primary group-hover:text-primary">
                    {feature.icon}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-serif text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full width feature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          whileHover={{ y: -8 }}
          className="group"
        >
          <div className="glass rounded-2xl p-8 lg:p-10 hover:border-accent/50 transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-[60px_1fr] gap-6 items-start">
              {/* Icon */}
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/40 to-secondary/30 rounded-lg blur-xl group-hover:from-accent/60 group-hover:to-secondary/50 transition-all duration-300" />
                <div className="relative w-16 h-16 bg-gradient-to-br from-accent/20 to-secondary/10 rounded-lg flex items-center justify-center text-accent group-hover:text-accent">
                  <Briefcase className="w-8 h-8" />
                </div>
              </div>

              {/* Content */}
              <div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
                  {features[4].title}
                </h3>
                <p className="text-foreground/60 leading-relaxed">
                  {features[4].description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
