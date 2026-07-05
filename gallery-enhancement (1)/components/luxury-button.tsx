import { ReactNode } from 'react'

interface LuxuryButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'glass'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  fullWidth?: boolean
}

export function LuxuryButton({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
}: LuxuryButtonProps) {
  const variantClasses = {
    primary: 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/30',
    secondary: 'bg-gradient-to-r from-secondary to-accent text-white hover:shadow-lg hover:shadow-secondary/30',
    outline: 'border-2 border-primary text-primary bg-transparent hover:bg-primary/10',
    glass: 'glass text-foreground hover:bg-white/20',
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const widthClass = fullWidth ? 'w-full' : ''

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        button-luxury rounded-full font-semibold
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${widthClass}
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  )
}
