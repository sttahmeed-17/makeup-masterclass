import { TrendingUp, TrendingDown } from 'lucide-react'
import { ReactNode } from 'react'

interface KPICardProps {
  title: string
  value: string | number
  icon: ReactNode
  trend?: {
    value: number
    label: string
    direction: 'up' | 'down'
  }
  color?: 'purple' | 'pink' | 'gold' | 'blue'
}

const colorMap = {
  purple: 'from-purple-500/20 to-purple-500/5 border-purple-500/20 shadow-purple-500/10',
  pink: 'from-pink-500/20 to-pink-500/5 border-pink-500/20 shadow-pink-500/10',
  gold: 'from-amber-500/20 to-amber-500/5 border-amber-500/20 shadow-amber-500/10',
  blue: 'from-blue-500/20 to-blue-500/5 border-blue-500/20 shadow-blue-500/10',
}

const iconColorMap = {
  purple: 'text-purple-400',
  pink: 'text-pink-400',
  gold: 'text-amber-400',
  blue: 'text-blue-400',
}

export function KPICard({
  title,
  value,
  icon,
  trend,
  color = 'purple',
}: KPICardProps) {
  return (
    <div className={`glass-saas-hover bg-gradient-to-br ${colorMap[color]} p-6 shadow-lg shadow-${color === 'purple' ? 'purple' : color === 'pink' ? 'pink' : color === 'gold' ? 'amber' : 'blue'}-500/10`}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-white/60 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
          {trend && (
            <div className="flex items-center gap-1 pt-2">
              {trend.direction === 'up' ? (
                <TrendingUp className="w-4 h-4 text-green-400" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-400" />
              )}
              <span className={`text-sm font-medium ${trend.direction === 'up' ? 'text-green-400' : 'text-red-400'}`}>
                {trend.value}%
              </span>
              <span className="text-white/60 text-sm">{trend.label}</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center ${iconColorMap[color]}`}>
          {icon}
        </div>
      </div>
    </div>
  )
}
