import { cn, getClassLabel } from '@/lib/utils'
import { Card } from '@/components/ui/Card'
import { Flame, Thermometer, Snowflake } from 'lucide-react'

interface ClassificationCardProps {
  type: 'quente' | 'morno' | 'frio'
  count: number
  percentage: number
  onClick?: () => void
}

export function ClassificationCard({ type, count, percentage, onClick }: ClassificationCardProps) {
  const config = {
    quente: {
      icon: Flame,
      bgColor: 'bg-status-hot/10',
      borderColor: 'border-status-hot/30 hover:border-status-hot/50',
      iconBg: 'bg-status-hot/20',
      iconColor: 'text-status-hot',
      barColor: 'bg-status-hot',
    },
    morno: {
      icon: Thermometer,
      bgColor: 'bg-status-warm/10',
      borderColor: 'border-status-warm/30 hover:border-status-warm/50',
      iconBg: 'bg-status-warm/20',
      iconColor: 'text-status-warm',
      barColor: 'bg-status-warm',
    },
    frio: {
      icon: Snowflake,
      bgColor: 'bg-status-cold/10',
      borderColor: 'border-status-cold/30 hover:border-status-cold/50',
      iconBg: 'bg-status-cold/20',
      iconColor: 'text-status-cold',
      barColor: 'bg-status-cold',
    },
  }

  const { icon: Icon, borderColor, iconBg, iconColor, barColor } = config[type]

  return (
    <Card
      hover
      className={cn('transition-all cursor-pointer', borderColor)}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        <div className={cn('p-3 rounded-xl', iconBg)}>
          <Icon className={cn('w-6 h-6', iconColor)} />
        </div>
        <div className="flex-1">
          <div className="flex items-baseline justify-between mb-1">
            <span className="text-sm font-medium text-asx-text-muted">
              {getClassLabel(type)}
            </span>
            <span className="text-lg font-bold text-asx-text">{count}</span>
          </div>
          <div className="h-1.5 bg-asx-border rounded-full overflow-hidden">
            <div
              className={cn('h-full rounded-full transition-all duration-500', barColor)}
              style={{ width: `${Math.min(percentage, 100)}%` }}
            />
          </div>
          <p className="text-xs text-asx-text-subtle mt-1">{percentage.toFixed(1)}% do total</p>
        </div>
      </div>
    </Card>
  )
}
