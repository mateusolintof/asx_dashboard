import { useEffect, useMemo } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { KPICard } from '@/components/cards/KPICard'
import { BarChartComponent } from '@/components/charts/BarChartComponent'
import { useStore } from '@/stores/useStore'
import { formatCurrency } from '@/lib/supabase'
import { cn } from '@/lib/utils'
import { Users, Trophy, Target, DollarSign, TrendingUp, Phone } from 'lucide-react'

export function Vendedores() {
  const { agents, agentPerformance, isLoading, fetchDashboardData } = useStore()

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  // Calculate ranking
  const ranking = useMemo(() => {
    return [...agentPerformance].sort((a, b) => b.total_leads - a.total_leads)
  }, [agentPerformance])

  // Chart data for leads by agent
  const leadsChartData = useMemo(() => {
    return agentPerformance.map(a => ({
      name: a.agent_name,
      value: a.total_leads,
      color: '#FF1B1B'
    }))
  }, [agentPerformance])

  // Chart data for volume by agent
  const volumeChartData = useMemo(() => {
    return agentPerformance.map(a => ({
      name: a.agent_name,
      value: a.total_volume,
      color: '#3467EF'
    }))
  }, [agentPerformance])

  if (isLoading && agents.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-asx-red border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header
        title="Vendedores"
        subtitle={`${agents.length} vendedores ativos`}
      />

      <div className="p-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Vendedores"
            value={agents.length}
            icon={Users}
            color="blue"
          />
          <KPICard
            title="Total Leads Atribuidos"
            value={agentPerformance.reduce((sum, a) => sum + a.total_leads, 0)}
            icon={Target}
            color="green"
          />
          <KPICard
            title="Volume Total"
            value={formatCurrency(agentPerformance.reduce((sum, a) => sum + a.total_volume, 0))}
            icon={DollarSign}
            color="red"
          />
          <KPICard
            title="Media por Vendedor"
            value={agents.length > 0
              ? (agentPerformance.reduce((sum, a) => sum + a.total_leads, 0) / agents.length).toFixed(1)
              : 0}
            icon={TrendingUp}
            color="orange"
            subtitle="leads/vendedor"
          />
        </div>

        {/* Ranking */}
        <Card>
          <CardHeader
            title="Ranking de Performance"
            subtitle="Vendedores ordenados por quantidade de leads"
          />
          <CardContent>
            <div className="space-y-3">
              {ranking.map((agent, index) => {
                const maxLeads = ranking[0]?.total_leads || 1
                const percentage = (agent.total_leads / maxLeads) * 100

                return (
                  <div key={agent.agent_id} className="flex items-center gap-4">
                    {/* Position */}
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm',
                      index === 0 ? 'bg-yellow-500/20 text-yellow-500' :
                      index === 1 ? 'bg-gray-300/20 text-gray-300' :
                      index === 2 ? 'bg-orange-500/20 text-orange-500' :
                      'bg-asx-border text-asx-text-muted'
                    )}>
                      {index === 0 ? <Trophy className="w-4 h-4" /> : index + 1}
                    </div>

                    {/* Agent Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-semibold text-asx-text">{agent.agent_name}</span>
                        <span className="text-sm font-bold text-asx-text">{agent.total_leads} leads</span>
                      </div>
                      <div className="h-2 bg-asx-border rounded-full overflow-hidden">
                        <div
                          className={cn(
                            'h-full rounded-full transition-all duration-500',
                            index === 0 ? 'bg-yellow-500' :
                            index === 1 ? 'bg-gray-400' :
                            index === 2 ? 'bg-orange-500' :
                            'bg-asx-red'
                          )}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="flex items-center gap-4 mt-1 text-xs text-asx-text-muted">
                        <span className="text-status-hot">{agent.hot_leads} quentes</span>
                        <span className="text-status-warm">{agent.warm_leads} mornos</span>
                        <span className="text-status-cold">{agent.cold_leads} frios</span>
                        <span className="ml-auto">{formatCurrency(agent.total_volume)} volume</span>
                      </div>
                    </div>
                  </div>
                )
              })}

              {ranking.length === 0 && (
                <p className="text-center text-asx-text-muted py-8">
                  Nenhum dado de performance disponivel
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BarChartComponent
            data={leadsChartData}
            title="Leads por Vendedor"
            subtitle="Quantidade de leads atribuidos"
          />
          <BarChartComponent
            data={volumeChartData}
            title="Volume por Vendedor"
            subtitle="Valor total projetado"
            color="#3467EF"
          />
        </div>

        {/* Agent Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map(agent => {
            const perf = agentPerformance.find(a => a.agent_id === agent.id)
            return (
              <Card key={agent.id} hover>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-asx-red flex items-center justify-center">
                    <span className="text-lg font-bold text-white">
                      {agent.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-asx-text">{agent.name}</h4>
                    <p className="text-sm text-asx-text-muted flex items-center gap-1 mt-0.5">
                      <Phone className="w-3.5 h-3.5" />
                      {agent.phone}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-asx-border grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-bold text-asx-text">{perf?.total_leads || 0}</p>
                    <p className="text-xs text-asx-text-muted">Total Leads</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-status-hot">{perf?.hot_leads || 0}</p>
                    <p className="text-xs text-asx-text-muted">Quentes</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-asx-text">{perf?.avg_score.toFixed(0) || 0}</p>
                    <p className="text-xs text-asx-text-muted">Score Medio</p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-asx-border">
                  <p className="text-sm text-asx-text-muted">
                    Volume: <span className="font-semibold text-asx-text">{formatCurrency(perf?.total_volume || 0)}</span>
                  </p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
