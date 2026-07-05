import { ReactNode } from 'react'

interface ContainerProps {
  children: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Container({
  children,
  className = '',
  size = 'lg',
  padding = 'md',
}: ContainerProps) {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-7xl',
    full: 'max-w-none',
  }

  const paddingClasses = {
    none: 'px-0',
    sm: 'px-4 sm:px-6',
    md: 'px-4 sm:px-6 lg:px-8',
    lg: 'px-4 sm:px-6 lg:px-8 py-16 md:py-24',
  }

  return (
    <div className={`
      mx-auto
      ${sizeClasses[size]}
      ${paddingClasses[padding]}
      ${className}
    `}>
      {children}
    </div>
  )
}
