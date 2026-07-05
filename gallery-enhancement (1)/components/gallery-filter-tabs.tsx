'use client'

export function GalleryFilterTabs({
  activeFilter,
  onFilterChange,
}: {
  activeFilter: string
  onFilterChange: (filter: string) => void
}) {
  const filters = [
    'All',
    'Photos',
    'Videos',
    'Bridal',
    'Party Makeup',
    'Student Work',
    'Before & After',
    'Behind the Scenes',
    'Masterclass Highlights',
  ]

  return (
    <div className="flex flex-wrap gap-3 justify-center mb-12">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
            activeFilter === filter
              ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
              : 'bg-white/10 text-foreground/70 hover:text-foreground border border-white/20'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
