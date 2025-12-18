import { Card } from '@/components/ui/Card'
import { cn, getClassLabel, getClassColor, getClassBgColor, formatPhone, BRAZILIAN_STATES } from '@/lib/utils'
import { formatCurrency, formatRelativeTime } from '@/lib/supabase'
import { Building2, MapPin, Phone, DollarSign, Clock, User, ShoppingBag } from 'lucide-react'
import type { Lead } from '@/types'

interface LeadCardProps {
  lead: Lead
  onClick?: () => void
}

export function LeadCard({ lead, onClick }: LeadCardProps) {
  const volume = lead.volume ? parseInt(lead.volume.replace(/\D/g, '')) || 0 : 0

  return (
    <Card hover className="group" onClick={onClick}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-asx-border flex items-center justify-center">
            <User className="w-5 h-5 text-asx-text-muted" />
          </div>
          <div>
            <h4 className="font-semibold text-asx-text group-hover:text-asx-red transition-colors">
              {lead.contact?.name || 'Sem nome'}
            </h4>
            <p className="text-sm text-asx-text-muted flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" />
              {lead.company?.trade_name || lead.company?.legal_name || 'Empresa não informada'}
            </p>
          </div>
        </div>

        {/* Score Badge */}
        <div className="flex flex-col items-end gap-1">
          <span
            className={cn(
              'px-2.5 py-1 rounded-full text-xs font-semibold',
              getClassBgColor(lead.class),
              getClassColor(lead.class)
            )}
          >
            {getClassLabel(lead.class)}
          </span>
          {lead.score && (
            <span className="text-xs text-asx-text-subtle">
              Score: {lead.score}
            </span>
          )}
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="flex items-center gap-2 text-sm text-asx-text-muted">
          <MapPin className="w-4 h-4 text-asx-text-subtle" />
          <span>{lead.regiao ? BRAZILIAN_STATES[lead.regiao] || lead.regiao : 'N/A'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-asx-text-muted">
          <DollarSign className="w-4 h-4 text-asx-text-subtle" />
          <span>{volume > 0 ? formatCurrency(volume) + '/mes' : 'N/A'}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-asx-text-muted">
          <Phone className="w-4 h-4 text-asx-text-subtle" />
          <span>{formatPhone(lead.contact?.phone || null)}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-asx-text-muted">
          <Clock className="w-4 h-4 text-asx-text-subtle" />
          <span>{lead.qualified_at ? formatRelativeTime(lead.qualified_at) : 'Pendente'}</span>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-asx-border">
        <div className="flex items-center gap-2">
          {lead.ja_compra_asx !== null && (
            <span
              className={cn(
                'px-2 py-0.5 rounded text-xs font-medium',
                lead.ja_compra_asx
                  ? 'bg-chart-5/20 text-chart-5'
                  : 'bg-asx-border text-asx-text-muted'
              )}
            >
              <ShoppingBag className="w-3 h-3 inline mr-1" />
              {lead.ja_compra_asx ? 'Cliente ASX' : 'Novo cliente'}
            </span>
          )}
        </div>
        {lead.assignment?.agent && (
          <span className="text-xs text-asx-text-subtle">
            Vendedor: <span className="text-asx-text-muted">{lead.assignment.agent.name}</span>
          </span>
        )}
      </div>
    </Card>
  )
}
