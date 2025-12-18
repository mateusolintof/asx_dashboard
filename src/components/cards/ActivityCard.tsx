import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { cn } from '@/lib/utils'
import { formatRelativeTime } from '@/lib/supabase'
import { UserPlus, ArrowRightLeft, CheckCircle, AlertCircle, Bot } from 'lucide-react'
import type { Event } from '@/types'

interface ActivityCardProps {
  events: Event[]
  className?: string
}

export function ActivityCard({ events, className }: ActivityCardProps) {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'handoff_complete':
        return ArrowRightLeft
      case 'lead_qualified':
        return CheckCircle
      case 'lead_created':
        return UserPlus
      case 'error':
        return AlertCircle
      default:
        return Bot
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case 'handoff_complete':
        return 'text-status-qualified bg-status-qualified/20'
      case 'lead_qualified':
        return 'text-status-qualified bg-status-qualified/20'
      case 'lead_created':
        return 'text-asx-accent bg-asx-accent/20'
      case 'error':
        return 'text-status-hot bg-status-hot/20'
      default:
        return 'text-asx-text-muted bg-asx-border'
    }
  }

  const getEventDescription = (event: Event) => {
    const payload = event.payload as Record<string, unknown>

    switch (event.type) {
      case 'handoff_complete':
        return `Lead ${payload.phone || 'desconhecido'} transferido para ${payload.agent_name || 'vendedor'}`
      case 'lead_qualified':
        return `Lead qualificado com score ${payload.score || 'N/A'}`
      case 'label_added':
        return `Labels adicionadas: ${(payload.labels as string[])?.join(', ') || 'N/A'}`
      case 'score_calculated':
        return `Score calculado: ${payload.score || 'N/A'} (${payload.class || 'N/A'})`
      default:
        return event.type.replace(/_/g, ' ')
    }
  }

  return (
    <Card className={className}>
      <CardHeader title="Atividades Recentes" subtitle="Ultimos eventos do sistema" />
      <CardContent>
        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
          {events.length === 0 ? (
            <p className="text-sm text-asx-text-muted text-center py-8">
              Nenhuma atividade recente
            </p>
          ) : (
            events.slice(0, 10).map((event) => {
              const Icon = getEventIcon(event.type)
              const colorClass = getEventColor(event.type)

              return (
                <div key={event.id} className="flex items-start gap-3">
                  <div className={cn('p-2 rounded-lg shrink-0', colorClass)}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-asx-text truncate">
                      {getEventDescription(event)}
                    </p>
                    <p className="text-xs text-asx-text-subtle mt-0.5">
                      {formatRelativeTime(event.created_at)}
                    </p>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
