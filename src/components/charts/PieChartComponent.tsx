import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

interface DataPoint {
  name: string
  value: number
  color: string
  [key: string]: string | number
}

interface PieChartProps {
  data: DataPoint[]
  title?: string
  subtitle?: string
  className?: string
  showLegend?: boolean
  innerRadius?: number
  outerRadius?: number
}

export function PieChartComponent({
  data,
  title,
  subtitle,
  className,
  showLegend = true,
  innerRadius = 60,
  outerRadius = 100
}: PieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <Card className={className}>
      {title && <CardHeader title={title} subtitle={subtitle} />}
      <CardContent>
        <div className="h-[280px] w-full relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#141414',
                  border: '1px solid #262626',
                  borderRadius: '8px',
                  color: '#FFFFFF',
                }}
                formatter={(value, name) => {
                  if (value === undefined) return ['', name || '']
                  return [
                    `${value} (${((Number(value) / total) * 100).toFixed(1)}%)`,
                    name || ''
                  ]
                }}
              />
              {showLegend && (
                <Legend
                  layout="vertical"
                  verticalAlign="middle"
                  align="right"
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ paddingLeft: '20px' }}
                  formatter={(value) => (
                    <span style={{ color: '#A1A1AA', fontSize: '12px' }}>
                      {value}
                    </span>
                  )}
                />
              )}
            </PieChart>
          </ResponsiveContainer>
          {/* Center label for donut chart */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ left: '-50px' }}>
            <div className="text-center">
              <p className="text-2xl font-bold text-asx-text">{total}</p>
              <p className="text-xs text-asx-text-muted">Total</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
