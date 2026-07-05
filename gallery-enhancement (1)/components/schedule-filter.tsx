'use client'

import { useState } from 'react'

type FilterLevel = 'all' | 'beginner' | 'advanced' | 'bridal'
type FilterMode = 'all' | 'online' | 'offline'

interface ScheduleFilterProps {
  onLevelChange?: (level: FilterLevel) => void
  onModeChange?: (mode: FilterMode) => void
}

export function ScheduleFilter({ onLevelChange, onModeChange }: ScheduleFilterProps) {
  const [selectedLevel, setSelectedLevel] = useState<FilterLevel>('all')
  const [selectedMode, setSelectedMode] = useState<FilterMode>('all')

  const handleLevelChange = (level: FilterLevel) => {
    setSelectedLevel(level)
    onLevelChange?.(level)
  }

  const handleModeChange = (mode: FilterMode) => {
    setSelectedMode(mode)
    onModeChange?.(mode)
  }

  const levelOptions = [
    { id: 'all', label: 'All Levels' },
    { id: 'beginner', label: 'Beginner' },
    { id: 'advanced', label: 'Advanced' },
    { id: 'bridal', label: 'Bridal' },
  ]

  const modeOptions = [
    { id: 'all', label: 'All Classes' },
    { id: 'online', label: 'Online' },
    { id: 'offline', label: 'Offline' },
  ]

  return (
    <div className="glass p-6 mb-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Level Filter */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">Class Level</h3>
          <div className="flex flex-wrap gap-3">
            {levelOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleLevelChange(option.id as FilterLevel)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedLevel === option.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-white/10 text-foreground/70 hover:bg-white/20'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mode Filter */}
        <div>
          <h3 className="text-sm font-semibold text-foreground mb-4">Class Format</h3>
          <div className="flex flex-wrap gap-3">
            {modeOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => handleModeChange(option.id as FilterMode)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedMode === option.id
                    ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg'
                    : 'bg-white/10 text-foreground/70 hover:bg-white/20'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
