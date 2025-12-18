import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { cn } from '@/lib/utils'

interface FunnelStage {
  label: string
  value: number
  color: string
}

interface FunnelChartProps {
  data: FunnelStage[]
  title?: string
  className?: string
}

export function FunnelChart({ data, title = 'Funil de Conversao', className }: FunnelChartProps) {
  const maxValue = Math.max(...data.map(d => d.value))

  return (
    <Card className={className}>
      <CardHeader title={title} />
      <CardContent>
        <div className="space-y-3">
          {data.map((stage, index) => {
            const widthPercent = maxValue > 0 ? (stage.value / maxValue) * 100 : 0
            const conversionRate = index > 0 && data[index - 1].value > 0
              ? ((stage.value / data[index - 1].value) * 100).toFixed(1)
              : null

            return (
              <div key={stage.label} className="relative">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-asx-text-muted">{stage.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-asx-text">{stage.value}</span>
                    {conversionRate && (
                      <span className="text-xs text-asx-text-subtle">
                        ({conversionRate}%)
                      </span>
                    )}
                  </div>
                </div>
                <div className="h-8 bg-asx-border rounded-lg overflow-hidden">
                  <div
                    className={cn('h-full rounded-lg transition-all duration-700 flex items-center justify-end pr-3')}
                    style={{
                      width: `${Math.max(widthPercent, 10)}%`,
                      backgroundColor: stage.color,
                    }}
                  >
                    {widthPercent > 20 && (
                      <span className="text-xs font-semibold text-white">
                        {widthPercent.toFixed(0)}%
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
