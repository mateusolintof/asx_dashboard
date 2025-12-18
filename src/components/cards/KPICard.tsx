import { cn } from '@/lib/utils'
import { Card } from '@/components/ui/Card'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface KPICardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: LucideIcon
  trend?: {
    value: number
    label?: string
  }
  color?: 'default' | 'red' | 'green' | 'blue' | 'orange' | 'purple'
  className?: string
}

export function KPICard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  color = 'default',
  className
}: KPICardProps) {
  const colorClasses = {
    default: 'bg-asx-text-subtle/20 text-asx-text-muted',
    red: 'bg-asx-red/20 text-asx-red',
    green: 'bg-status-qualified/20 text-status-qualified',
    blue: 'bg-status-cold/20 text-status-cold',
    orange: 'bg-status-warm/20 text-status-warm',
    purple: 'bg-chart-5/20 text-chart-5',
  }

  const getTrendIcon = () => {
    if (!trend) return null
    if (trend.value > 0) return <TrendingUp className="w-3.5 h-3.5" />
    if (trend.value < 0) return <TrendingDown className="w-3.5 h-3.5" />
    return <Minus className="w-3.5 h-3.5" />
  }

  const getTrendColor = () => {
    if (!trend) return ''
    if (trend.value > 0) return 'text-status-qualified'
    if (trend.value < 0) return 'text-status-hot'
    return 'text-asx-text-muted'
  }

  return (
    <Card className={cn('relative overflow-hidden', className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm text-asx-text-muted font-medium">{title}</p>
          <p className="text-2xl font-bold text-asx-text">{value}</p>
          {(subtitle || trend) && (
            <div className="flex items-center gap-2">
              {trend && (
                <span className={cn('flex items-center gap-1 text-xs font-medium', getTrendColor())}>
                  {getTrendIcon()}
                  {trend.value > 0 ? '+' : ''}{trend.value}%
                </span>
              )}
              {subtitle && (
                <span className="text-xs text-asx-text-subtle">{subtitle}</span>
              )}
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn('p-2.5 rounded-lg', colorClasses[color])}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </Card>
  )
}
