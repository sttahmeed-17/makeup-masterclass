import { ReactNode } from 'react'

interface PageSectionProps {
  children: ReactNode
  title?: string
  subtitle?: string
  className?: string
  gradient?: boolean
  centerText?: boolean
  fullHeight?: boolean
}

export function PageSection({
  children,
  title,
  subtitle,
  className = '',
  gradient = false,
  centerText = false,
  fullHeight = false,
}: PageSectionProps) {
  const baseClasses = gradient ? 'bg-gradient-to-br from-background to-primary/5' : 'bg-background'
  const heightClass = fullHeight ? 'min-h-[calc(100vh-8rem)]' : ''
  const textAlign = centerText ? 'text-center' : ''

  return (
    <section className={`${baseClasses} ${heightClass} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {(title || subtitle) && (
          <div className={`mb-12 space-y-2 ${centerText ? 'mx-auto max-w-2xl' : ''}`}>
            {title && (
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={`text-lg text-foreground/60 ${textAlign}`}>
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
