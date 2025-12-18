import { useState, useEffect, useCallback } from 'react'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { cn, getClassLabel, formatCNPJ, formatPhone } from '@/lib/utils'
import { formatCurrency, formatDateTime } from '@/lib/supabase'
import { useStore } from '@/stores/useStore'
import {
  User,
  Building2,
  FileText,
  MessageSquare,
  ShoppingBag,
  UserCheck
} from 'lucide-react'
import type { Lead, IAMessage } from '@/types'

interface LeadDetailModalProps {
  lead: Lead | null
  isOpen: boolean
  onClose: () => void
}

export function LeadDetailModal({ lead, isOpen, onClose }: LeadDetailModalProps) {
  const [messages, setMessages] = useState<IAMessage[]>([])
  const [loadingMessages, setLoadingMessages] = useState(false)
  const { fetchLeadConversation } = useStore()

  const loadMessages = useCallback(async (phone: string) => {
    setLoadingMessages(true)
    try {
      const data = await fetchLeadConversation(phone)
      setMessages(data)
    } finally {
      setLoadingMessages(false)
    }
  }, [fetchLeadConversation])

  useEffect(() => {
    if (lead?.contact?.phone && isOpen) {
      loadMessages(lead.contact.phone)
    }
  }, [lead, isOpen, loadMessages])

  if (!lead) return null

  const volume = lead.volume ? parseInt(lead.volume.replace(/\D/g, '')) || 0 : 0

  const getBadgeVariant = (leadClass: string | null) => {
    switch (leadClass) {
      case 'quente': return 'hot'
      case 'morno': return 'warm'
      case 'frio': return 'cold'
      default: return 'default'
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Detalhes do Lead" size="xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Column - Lead Info */}
        <div className="space-y-6">
          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-asx-text-muted uppercase tracking-wider flex items-center gap-2">
              <User className="w-4 h-4" />
              Contato
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-asx-border flex items-center justify-center">
                  <User className="w-6 h-6 text-asx-text-muted" />
                </div>
                <div>
                  <p className="font-semibold text-asx-text">{lead.contact?.name || 'Sem nome'}</p>
                  <p className="text-sm text-asx-text-muted">{formatPhone(lead.contact?.phone || null)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-asx-text-muted uppercase tracking-wider flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Empresa
            </h3>
            <div className="bg-asx-dark rounded-lg p-4 space-y-3">
              <div>
                <p className="text-xs text-asx-text-subtle">Razao Social</p>
                <p className="text-sm text-asx-text">{lead.company?.legal_name || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-asx-text-subtle">Nome Fantasia</p>
                <p className="text-sm text-asx-text">{lead.company?.trade_name || '-'}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-asx-text-subtle">CNPJ</p>
                  <p className="text-sm text-asx-text font-mono">{formatCNPJ(lead.company?.cnpj || null)}</p>
                </div>
                <div>
                  <p className="text-xs text-asx-text-subtle">CNAE</p>
                  <p className="text-sm text-asx-text">{lead.company?.cnae || '-'}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-asx-text-subtle">Cidade</p>
                  <p className="text-sm text-asx-text">{lead.company?.city || '-'}</p>
                </div>
                <div>
                  <p className="text-xs text-asx-text-subtle">Estado</p>
                  <p className="text-sm text-asx-text">{lead.company?.state || '-'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Qualification Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-asx-text-muted uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Qualificacao
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-asx-dark rounded-lg p-3">
                <p className="text-xs text-asx-text-subtle mb-1">Classificacao</p>
                <Badge variant={getBadgeVariant(lead.class)} size="md">
                  {getClassLabel(lead.class)}
                </Badge>
              </div>
              <div className="bg-asx-dark rounded-lg p-3">
                <p className="text-xs text-asx-text-subtle mb-1">Score</p>
                <p className="text-lg font-bold text-asx-text">{lead.score || 0}</p>
              </div>
              <div className="bg-asx-dark rounded-lg p-3">
                <p className="text-xs text-asx-text-subtle mb-1">Volume Mensal</p>
                <p className="text-lg font-bold text-asx-text">{volume > 0 ? formatCurrency(volume) : '-'}</p>
              </div>
              <div className="bg-asx-dark rounded-lg p-3">
                <p className="text-xs text-asx-text-subtle mb-1">Perfil</p>
                <p className="text-sm text-asx-text capitalize">{lead.perfil || '-'}</p>
              </div>
            </div>

            {/* ASX Customer Status */}
            <div className="flex items-center gap-3 p-3 bg-asx-dark rounded-lg">
              <ShoppingBag className="w-5 h-5 text-asx-text-muted" />
              <div>
                <p className="text-sm text-asx-text">
                  {lead.ja_compra_asx ? 'Ja compra produtos ASX' : 'Ainda nao compra ASX'}
                </p>
                {lead.fornecedor_atual && (
                  <p className="text-xs text-asx-text-muted">Fornecedor: {lead.fornecedor_atual}</p>
                )}
              </div>
            </div>

            {/* Assigned Agent */}
            {lead.assignment?.agent && (
              <div className="flex items-center gap-3 p-3 bg-asx-dark rounded-lg">
                <UserCheck className="w-5 h-5 text-status-qualified" />
                <div>
                  <p className="text-sm text-asx-text">Vendedor Responsavel</p>
                  <p className="text-sm text-asx-text-muted">{lead.assignment.agent.name}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Conversation */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-asx-text-muted uppercase tracking-wider flex items-center gap-2">
            <MessageSquare className="w-4 h-4" />
            Historico da Conversa
          </h3>

          <div className="bg-asx-dark rounded-lg p-4 h-[500px] overflow-y-auto">
            {loadingMessages ? (
              <div className="flex items-center justify-center h-full">
                <div className="w-8 h-8 border-2 border-asx-red border-t-transparent rounded-full animate-spin" />
              </div>
            ) : messages.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-asx-text-muted">
                <MessageSquare className="w-12 h-12 mb-2 opacity-50" />
                <p className="text-sm">Nenhuma mensagem encontrada</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      'flex',
                      msg.direction === 'user' ? 'justify-start' : 'justify-end'
                    )}
                  >
                    <div
                      className={cn(
                        'max-w-[80%] rounded-xl px-4 py-2',
                        msg.direction === 'user'
                          ? 'bg-asx-card text-asx-text rounded-bl-none'
                          : 'bg-asx-red text-white rounded-br-none'
                      )}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      <p className={cn(
                        'text-xs mt-1',
                        msg.direction === 'user' ? 'text-asx-text-subtle' : 'text-white/70'
                      )}>
                        {formatDateTime(msg.created_at)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}
