import { ReactNode } from 'react'

interface LuxuryCardProps {
  children: ReactNode
  className?: string
  hoverable?: boolean
  gradient?: 'primary' | 'accent' | 'none'
}

export function LuxuryCard({
  children,
  className = '',
  hoverable = true,
  gradient = 'none',
}: LuxuryCardProps) {
  const gradientClasses = {
    primary: 'gradient-primary',
    accent: 'gradient-accent',
    none: 'bg-card',
  }

  const hoverClasses = hoverable ? 'card-hover' : ''

  return (
    <div
      className={`
        glass rounded-3xl p-6 md:p-8 
        ${gradientClasses[gradient]} 
        ${hoverClasses}
        ${className}
      `}
    >
      {children}
    </div>
  )
}
