'use client'

import { motion } from 'framer-motion'
import { ZoomIn } from 'lucide-react'

const galleryItems = [
  { id: 1, title: 'Bridal Look', category: 'Bridal' },
  { id: 2, title: 'Everyday Glam', category: 'Everyday' },
  { id: 3, title: 'Smokey Eyes', category: 'Eye Makeup' },
  { id: 4, title: 'Festival Ready', category: 'Creative' },
  { id: 5, title: 'Contouring Masterpiece', category: 'Contouring' },
  { id: 6, title: 'Natural Radiance', category: 'Natural' },
]

export function GallerySection() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/5 relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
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
            Portfolio Gallery
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Explore stunning makeup transformations and artistry examples
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="group relative h-72 overflow-hidden rounded-2xl cursor-pointer"
            >
              {/* Image placeholder with gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 flex items-center justify-center">
                <div className="text-center">
                  <ZoomIn className="w-12 h-12 text-white/40 mx-auto mb-3" />
                  <p className="text-white/30 text-sm">Makeup Look</p>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300" />

              {/* Border glow on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-all duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="font-serif text-xl font-bold text-white mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-white/70">
                  {item.category}
                </p>
              </div>

              {/* Zoom Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileHover={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute top-4 right-4 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:bg-white/20 transition-all"
              >
                <ZoomIn className="w-5 h-5 text-white" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
            View Full Gallery
          </button>
        </motion.div>
      </div>
    </section>
  )
}
