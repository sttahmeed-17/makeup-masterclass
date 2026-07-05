'use client'

import { Play } from 'lucide-react'

interface FeaturedVideoProps {
  title: string
  description: string
  videoUrl: string
  thumbnail: string
  onPlay: () => void
}

export function FeaturedVideo({
  title,
  description,
  videoUrl,
  thumbnail,
  onPlay,
}: FeaturedVideoProps) {
  return (
    <div className="mb-16">
      <div className="relative rounded-2xl overflow-hidden aspect-video bg-black/20 group cursor-pointer">
        {/* Thumbnail */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/40 to-secondary/40 transition-transform duration-300 group-hover:scale-105"
          style={{
            backgroundImage: `url(${thumbnail})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

        {/* Play Button */}
        <button
          onClick={onPlay}
          className="absolute inset-0 flex items-center justify-center transition-all duration-300 group-hover:scale-110"
        >
          <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border-2 border-white/40 group-hover:bg-white/30 group-hover:border-white/60 transition-all">
            <Play className="w-12 h-12 text-white fill-white" />
          </div>
        </button>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 space-y-4">
          <div className="space-y-2">
            <h3 className="font-serif text-4xl font-bold text-white">{title}</h3>
            <p className="text-white/80 text-lg">{description}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
