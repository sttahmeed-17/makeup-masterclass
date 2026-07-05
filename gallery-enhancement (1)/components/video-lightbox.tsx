'use client'

import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface VideoItem {
  id: number
  title: string
  description: string
  videoUrl: string
  thumbnail: string
  duration: string
}

export function VideoLightbox({
  video,
  onClose,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
}: {
  video: VideoItem | null
  onClose: () => void
  onNext: () => void
  onPrev: () => void
  hasNext: boolean
  hasPrev: boolean
}) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (video) {
      setIsOpen(true)
    } else {
      setIsOpen(false)
    }
  }, [video])

  if (!video || !isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-black rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all backdrop-blur-md border border-white/20"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        {/* Video Container */}
        <div className="aspect-video bg-black flex items-center justify-center">
          {video.videoUrl.includes('youtube') ? (
            <iframe
              className="w-full h-full rounded-t-2xl"
              src={video.videoUrl}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              className="w-full h-full rounded-t-2xl"
              controls
              autoPlay
              src={video.videoUrl}
            />
          )}
        </div>

        {/* Content */}
        <div className="p-8 space-y-4">
          <h2 className="font-serif text-3xl font-bold text-white">{video.title}</h2>
          <p className="text-white/70 text-lg">{video.description}</p>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center px-8 pb-8 gap-4">
          <button
            onClick={onPrev}
            disabled={!hasPrev}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
              hasPrev
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-white/5 text-white/30 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <button
            onClick={onNext}
            disabled={!hasNext}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
              hasNext
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-white/5 text-white/30 cursor-not-allowed'
            }`}
          >
            Next
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
