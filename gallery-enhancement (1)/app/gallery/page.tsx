'use client'

import { useState } from 'react'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'
import { ZoomIn, Play } from 'lucide-react'
import { GalleryFilterTabs } from '@/components/gallery-filter-tabs'
import { VideoLightbox } from '@/components/video-lightbox'
import { FeaturedVideo } from '@/components/featured-video'

const photoItems = [
  {
    id: 1,
    type: 'photo',
    category: 'Bridal',
    title: 'Elegant Bridal Glow',
    description: 'Timeless bridal makeup with pearls and gold accents',
  },
  {
    id: 2,
    type: 'photo',
    category: 'Party Makeup',
    title: 'Glamorous Evening Look',
    description: 'Dramatic eyeshadow with shimmer and bold lips',
  },
  {
    id: 3,
    type: 'photo',
    category: 'Student Work',
    title: 'Natural Daytime Makeup',
    description: 'Fresh and minimal makeup technique',
  },
  {
    id: 4,
    type: 'photo',
    category: 'Bridal',
    title: 'Classic Pink Bridal',
    description: 'Romantic and soft bridal makeup',
  },
  {
    id: 5,
    type: 'photo',
    category: 'Party Makeup',
    title: 'Metallic Smokey Eye',
    description: 'Professional party makeup with metallic finishes',
  },
  {
    id: 6,
    type: 'photo',
    category: 'Student Work',
    title: 'Contouring Masterpiece',
    description: 'Advanced contouring and highlighting techniques',
  },
]

const videoItems = [
  {
    id: 101,
    type: 'video',
    category: 'Masterclass Highlights',
    title: 'Bridal Makeup Tutorial',
    description: 'Step-by-step guide to creating elegant bridal makeup',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    thumbnail:
      'https://images.unsplash.com/photo-1487412947cee85c92d5ff354cf155f0?w=600&h=400&fit=crop',
    duration: '12:45',
    uploadDate: '2024-01-15',
  },
  {
    id: 102,
    type: 'video',
    category: 'Behind the Scenes',
    title: 'Masterclass Setup',
    description: 'See how we prepare our masterclass sessions',
    videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
    thumbnail:
      'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=400&fit=crop',
    duration: '8:30',
    uploadDate: '2024-01-10',
  },
  {
    id: 103,
    type: 'video',
    category: 'Before & After',
    title: 'Complete Makeup Transformation',
    description: 'Watch the complete transformation process',
    videoUrl: 'https://www.youtube.com/embed/WoM3wuI8tKA',
    thumbnail:
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    duration: '15:20',
    uploadDate: '2024-01-05',
  },
  {
    id: 104,
    type: 'video',
    category: 'Masterclass Highlights',
    title: 'Student Work Showcase',
    description: 'Highlights from our talented students',
    videoUrl: 'https://www.youtube.com/embed/9bZkp7q19f0',
    thumbnail:
      'https://images.unsplash.com/photo-1522335521411-b2db3d826913?w=600&h=400&fit=crop',
    duration: '10:15',
    uploadDate: '2024-01-01',
  },
]

const featuredVideo = {
  id: 105,
  title: 'Master the Art of Makeup',
  description: 'Join us for an exclusive masterclass experience',
  videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  thumbnail:
    'https://images.unsplash.com/photo-1487412947cee85c92d5ff354cf155f0?w=1200&h=600&fit=crop',
}

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedVideo, setSelectedVideo] = useState<(typeof videoItems)[0] | null>(null)

  const getFilteredItems = () => {
    if (activeFilter === 'All') {
      return [...photoItems, ...videoItems]
    }
    if (activeFilter === 'Photos') {
      return photoItems
    }
    if (activeFilter === 'Videos') {
      return videoItems
    }
    return [...photoItems, ...videoItems].filter((item) => item.category === activeFilter)
  }

  const filteredItems = getFilteredItems()
  const videoIndex = selectedVideo
    ? videoItems.findIndex((v) => v.id === selectedVideo.id)
    : -1

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="space-y-12">
            {/* Header */}
            <div className="text-center space-y-4">
              <h1 className="font-serif text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Portfolio Gallery
              </h1>
              <p className="text-xl text-foreground/60 max-w-2xl mx-auto">
                Explore stunning makeup transformations and engaging tutorials from our masterclass
              </p>
            </div>

            {/* Featured Video Section */}
            <FeaturedVideo
              title={featuredVideo.title}
              description={featuredVideo.description}
              videoUrl={featuredVideo.videoUrl}
              thumbnail={featuredVideo.thumbnail}
              onPlay={() => setSelectedVideo(videoItems[0])}
            />

            {/* Filter Tabs */}
            <GalleryFilterTabs
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />

            {/* Masonry Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
                  onClick={() => {
                    if (item.type === 'video') {
                      setSelectedVideo(item)
                    }
                  }}
                >
                  {/* Image/Thumbnail */}
                  <div
                    className={`w-full h-full bg-gradient-to-br transition-transform duration-300 group-hover:scale-110 ${
                      item.category === 'Bridal'
                        ? 'from-pink-500/30 to-rose-500/30'
                        : item.category === 'Party Makeup'
                          ? 'from-purple-500/30 to-primary/30'
                          : item.category === 'Student Work'
                            ? 'from-secondary/30 to-accent/30'
                            : 'from-primary/30 to-secondary/30'
                    }`}
                  />

                  {/* Video Badge */}
                  {item.type === 'video' && (
                    <>
                      <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold flex items-center gap-1">
                        <Play className="w-3 h-3 fill-current" />
                        {(item as typeof videoItems[0]).duration}
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border-2 border-white/40 group-hover:bg-white/30 group-hover:border-white/60 transition-all group-hover:scale-110">
                          <Play className="w-8 h-8 text-white fill-white" />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 space-y-4">
                    <div>
                      <div className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold mb-2">
                        {item.category}
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-white">{item.title}</h3>
                      <p className="text-white/80 text-sm">{item.description}</p>
                    </div>

                    <button className="flex items-center justify-center gap-2 w-full px-4 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-all">
                      {item.type === 'video' ? (
                        <>
                          <Play className="w-5 h-5" />
                          Watch Video
                        </>
                      ) : (
                        <>
                          <ZoomIn className="w-5 h-5" />
                          View Full Image
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              {[
                { stat: '500+', label: 'Beautiful Transformations' },
                { stat: '98%', label: 'Student Satisfaction' },
                { stat: '8+', label: 'Years of Experience' },
              ].map((item, idx) => (
                <div key={idx} className="glass p-8 text-center space-y-2">
                  <div className="text-4xl font-bold text-primary">{item.stat}</div>
                  <p className="text-foreground/70">{item.label}</p>
                </div>
              ))}
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-12 text-center space-y-6 mt-16">
              <h2 className="font-serif text-4xl font-bold text-foreground">
                Create Your Own Masterpiece
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                Join our next masterclass and see your own work featured in our gallery
              </p>
              <a
                href="/booking"
                className="inline-block px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-bold text-lg hover:shadow-2xl transition-all hover:scale-105"
              >
                Book Your Masterclass
              </a>
            </div>
          </div>
        </div>
      </main>
      <VideoLightbox
        video={selectedVideo}
        onClose={() => setSelectedVideo(null)}
        onNext={() => {
          if (videoIndex < videoItems.length - 1) {
            setSelectedVideo(videoItems[videoIndex + 1])
          }
        }}
        onPrev={() => {
          if (videoIndex > 0) {
            setSelectedVideo(videoItems[videoIndex - 1])
          }
        }}
        hasNext={videoIndex < videoItems.length - 1}
        hasPrev={videoIndex > 0}
      />
      <Footer />
      <WhatsAppButton />
    </>
  )
}
