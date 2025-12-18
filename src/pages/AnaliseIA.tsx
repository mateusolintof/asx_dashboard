import { useEffect, useState, useMemo, useCallback } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { KPICard } from '@/components/cards/KPICard'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { useStore } from '@/stores/useStore'
import { supabase, formatDateTime } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import {
  Bot,
  MessageSquare,
  TrendingUp,
  AlertTriangle,
  Search,
  ChevronRight,
  CheckCircle,
  Zap,
  Brain,
  BarChart3,
  Clock
} from 'lucide-react'
import type { IAMessage } from '@/types'

interface ConversationSummary {
  phone: string
  message_count: number
  first_message: string
  last_message: string
  has_qualification: boolean
  contact_name?: string
}

export function AnaliseIA() {
  const [conversations, setConversations] = useState<ConversationSummary[]>([])
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [conversationMessages, setConversationMessages] = useState<IAMessage[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  const { leads, contacts, metrics, fetchDashboardData } = useStore()

  const loadConversations = useCallback(async () => {
    setLoading(true)
    try {
      // Get all ia_messages grouped by phone
      const { data: messages, error } = await supabase
        .from('ia_messages')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      // Group by phone
      const grouped = (messages || []).reduce((acc, msg) => {
        if (!acc[msg.phone]) {
          acc[msg.phone] = []
        }
        acc[msg.phone].push(msg)
        return acc
      }, {} as Record<string, IAMessage[]>)

      // Create summaries
      const summaries: ConversationSummary[] = Object.entries(grouped).map(([phone, msgs]) => {
        const typedMsgs = msgs as IAMessage[]
        const sorted = typedMsgs.sort((a: IAMessage, b: IAMessage) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        )
        const contact = contacts.find(c => c.phone === phone)
        const lead = leads.find(l => l.contact?.phone === phone)

        return {
          phone,
          message_count: typedMsgs.length,
          first_message: sorted[0]?.created_at || '',
          last_message: sorted[sorted.length - 1]?.created_at || '',
          has_qualification: !!lead?.qualified_at,
          contact_name: contact?.name || undefined
        }
      })

      setConversations(summaries.sort((a, b) =>
        new Date(b.last_message).getTime() - new Date(a.last_message).getTime()
      ))
    } catch (error) {
      console.error('Error loading conversations:', error)
    } finally {
      setLoading(false)
    }
  }, [contacts, leads])

  useEffect(() => {
    fetchDashboardData()
    loadConversations()
  }, [fetchDashboardData, loadConversations])

  const loadConversationMessages = async (phone: string) => {
    const { data, error } = await supabase
      .from('ia_messages')
      .select('*')
      .eq('phone', phone)
      .order('created_at', { ascending: true })

    if (!error && data) {
      setConversationMessages(data)
    }
  }

  // Calculate IA metrics
  const iaMetrics = useMemo(() => {
    const totalConversations = conversations.length
    const qualifiedConversations = conversations.filter(c => c.has_qualification).length
    const qualificationRate = totalConversations > 0
      ? (qualifiedConversations / totalConversations) * 100
      : 0

    const avgMessages = totalConversations > 0
      ? conversations.reduce((sum, c) => sum + c.message_count, 0) / totalConversations
      : 0

    return {
      totalConversations,
      qualifiedConversations,
      qualificationRate,
      avgMessages
    }
  }, [conversations])

  // Filter conversations
  const filteredConversations = useMemo(() => {
    if (!search) return conversations
    const searchLower = search.toLowerCase()
    return conversations.filter(c =>
      c.phone.includes(search) ||
      c.contact_name?.toLowerCase().includes(searchLower)
    )
  }, [conversations, search])

  const handleOpenConversation = (phone: string) => {
    setSelectedConversation(phone)
    loadConversationMessages(phone)
  }

  if (loading && conversations.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-asx-red border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header
        title="Analise IA"
        subtitle="Monitoramento e analise do agente Joao"
      />

      <div className="p-6 space-y-6">
        {/* Warning Banner */}
        <Card className="bg-status-pending/10 border-status-pending/30">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-status-pending" />
            <div>
              <p className="font-medium text-status-pending">Area Restrita</p>
              <p className="text-sm text-asx-text-muted">
                Esta pagina contem analises detalhadas do agente IA. Acesso apenas para administradores.
              </p>
            </div>
          </div>
        </Card>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Conversas"
            value={iaMetrics.totalConversations}
            icon={MessageSquare}
            color="blue"
          />
          <KPICard
            title="Taxa de Qualificacao"
            value={`${iaMetrics.qualificationRate.toFixed(1)}%`}
            icon={TrendingUp}
            color="green"
            subtitle="Conversas → Leads qualificados"
          />
          <KPICard
            title="Qualificados"
            value={iaMetrics.qualifiedConversations}
            icon={CheckCircle}
            color="green"
          />
          <KPICard
            title="Msgs por Conversa"
            value={iaMetrics.avgMessages.toFixed(1)}
            icon={Bot}
            color="purple"
            subtitle="Media de interacoes"
          />
        </div>

        {/* Performance Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Metrics Cards */}
          <Card className="lg:col-span-1">
            <CardHeader title="Metricas do Joao" subtitle="Performance do agente IA" />
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-asx-dark rounded-lg">
                <div className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-chart-5" />
                  <span className="text-sm text-asx-text-muted">Conversoes</span>
                </div>
                <span className="font-bold text-asx-text">
                  {iaMetrics.qualifiedConversations}/{iaMetrics.totalConversations}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-asx-dark rounded-lg">
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-status-pending" />
                  <span className="text-sm text-asx-text-muted">Eficiencia</span>
                </div>
                <span className="font-bold text-asx-text">
                  {iaMetrics.qualificationRate.toFixed(0)}%
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-asx-dark rounded-lg">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-asx-accent" />
                  <span className="text-sm text-asx-text-muted">Interacoes/Lead</span>
                </div>
                <span className="font-bold text-asx-text">
                  {iaMetrics.avgMessages.toFixed(1)}
                </span>
              </div>

              <div className="flex items-center justify-between p-3 bg-asx-dark rounded-lg">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-status-qualified" />
                  <span className="text-sm text-asx-text-muted">Leads Quentes</span>
                </div>
                <span className="font-bold text-asx-text">
                  {metrics?.hot_leads || 0}
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Conversations List */}
          <Card className="lg:col-span-2">
            <CardHeader
              title="Historico de Conversas"
              subtitle="Todas as interacoes com o agente"
              action={
                <div className="w-64">
                  <Input
                    icon={Search}
                    placeholder="Buscar por telefone..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              }
            />
            <CardContent>
              <div className="space-y-2 max-h-[500px] overflow-y-auto">
                {filteredConversations.length === 0 ? (
                  <p className="text-center text-asx-text-muted py-8">
                    Nenhuma conversa encontrada
                  </p>
                ) : (
                  filteredConversations.map((conv) => (
                    <button
                      key={conv.phone}
                      onClick={() => handleOpenConversation(conv.phone)}
                      className={cn(
                        'w-full flex items-center gap-4 p-3 rounded-lg transition-colors',
                        'hover:bg-asx-card-hover text-left'
                      )}
                    >
                      <div className={cn(
                        'w-10 h-10 rounded-full flex items-center justify-center',
                        conv.has_qualification
                          ? 'bg-status-qualified/20'
                          : 'bg-asx-border'
                      )}>
                        {conv.has_qualification ? (
                          <CheckCircle className="w-5 h-5 text-status-qualified" />
                        ) : (
                          <MessageSquare className="w-5 h-5 text-asx-text-muted" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-asx-text truncate">
                            {conv.contact_name || conv.phone}
                          </p>
                          {conv.has_qualification && (
                            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-status-qualified/20 text-status-qualified">
                              Qualificado
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-asx-text-muted">
                          {conv.message_count} mensagens
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-asx-text-subtle">
                          {formatDateTime(conv.last_message)}
                        </p>
                      </div>

                      <ChevronRight className="w-5 h-5 text-asx-text-subtle" />
                    </button>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Insights Section */}
        <Card>
          <CardHeader
            title="Insights e Sugestoes"
            subtitle="Analise automatica do comportamento do agente"
          />
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-4 bg-asx-dark rounded-lg border border-asx-border">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-status-qualified" />
                  <h4 className="font-medium text-asx-text">Pontos Fortes</h4>
                </div>
                <ul className="space-y-2 text-sm text-asx-text-muted">
                  <li>• Coleta de dados estruturada</li>
                  <li>• Validacao de CNPJ automatica</li>
                  <li>• Fluxo de qualificacao definido</li>
                  <li>• Handoff automatico para vendedores</li>
                </ul>
              </div>

              <div className="p-4 bg-asx-dark rounded-lg border border-asx-border">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-status-pending" />
                  <h4 className="font-medium text-asx-text">Pontos de Atencao</h4>
                </div>
                <ul className="space-y-2 text-sm text-asx-text-muted">
                  <li>• {iaMetrics.avgMessages.toFixed(0)} mensagens em media</li>
                  <li>• Taxa de qualificacao: {iaMetrics.qualificationRate.toFixed(0)}%</li>
                  <li>• Leads nao convertidos: {iaMetrics.totalConversations - iaMetrics.qualifiedConversations}</li>
                </ul>
              </div>

              <div className="p-4 bg-asx-dark rounded-lg border border-asx-border">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-5 h-5 text-chart-5" />
                  <h4 className="font-medium text-asx-text">Sugestoes</h4>
                </div>
                <ul className="space-y-2 text-sm text-asx-text-muted">
                  <li>• Analisar conversas nao convertidas</li>
                  <li>• Otimizar perguntas de qualificacao</li>
                  <li>• Revisar objecoes mais comuns</li>
                  <li>• Ajustar tom de comunicacao</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Conversation Detail Modal */}
      <Modal
        isOpen={!!selectedConversation}
        onClose={() => {
          setSelectedConversation(null)
          setConversationMessages([])
        }}
        title={`Conversa: ${selectedConversation}`}
        size="lg"
      >
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          {conversationMessages.length === 0 ? (
            <p className="text-center text-asx-text-muted py-8">
              Nenhuma mensagem encontrada
            </p>
          ) : (
            conversationMessages.map((msg) => (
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
                      ? 'bg-asx-dark text-asx-text rounded-bl-none'
                      : 'bg-asx-red text-white rounded-br-none'
                  )}
                >
                  <p className="text-xs font-medium mb-1 opacity-70">
                    {msg.direction === 'user' ? 'Cliente' : 'Joao (IA)'}
                  </p>
                  <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                  <p className={cn(
                    'text-xs mt-1',
                    msg.direction === 'user' ? 'text-asx-text-subtle' : 'text-white/70'
                  )}>
                    {formatDateTime(msg.created_at)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </Modal>
    </div>
  )
}
