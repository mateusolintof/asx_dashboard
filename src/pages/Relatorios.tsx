import { useEffect, useMemo, useState } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { KPICard } from '@/components/cards/KPICard'
import { BarChartComponent } from '@/components/charts/BarChartComponent'
import { AreaChartComponent } from '@/components/charts/AreaChartComponent'
import { PieChartComponent } from '@/components/charts/PieChartComponent'
import { FunnelChart } from '@/components/charts/FunnelChart'
import { Button } from '@/components/ui/Button'
import { useStore } from '@/stores/useStore'
import { formatCurrency } from '@/lib/supabase'
import { cn, QUALIFIED_REGIONS } from '@/lib/utils'
import { format, subDays, eachDayOfInterval } from 'date-fns'
import {
  Download,
  TrendingUp,
  Users,
  Target,
  DollarSign
} from 'lucide-react'

export function Relatorios() {
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d'>('30d')

  const {
    leads,
    contacts,
    agentPerformance,
    regionMetrics,
    metrics,
    isLoading,
    fetchDashboardData
  } = useStore()

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  // Calculate time series data
  const timeSeriesData = useMemo(() => {
    const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90
    const endDate = new Date()
    const startDate = subDays(endDate, days)

    const dateMap = new Map<string, { leads: number; qualified: number; contacts: number }>()

    // Initialize all dates
    eachDayOfInterval({ start: startDate, end: endDate }).forEach(date => {
      const key = format(date, 'yyyy-MM-dd')
      dateMap.set(key, { leads: 0, qualified: 0, contacts: 0 })
    })

    // Count leads by date
    leads.forEach(lead => {
      const dateKey = lead.created_at.split('T')[0]
      if (dateMap.has(dateKey)) {
        const data = dateMap.get(dateKey)!
        data.leads++
        if (lead.qualified_at) data.qualified++
      }
    })

    // Count contacts by date
    contacts.forEach(contact => {
      const dateKey = contact.created_at.split('T')[0]
      if (dateMap.has(dateKey)) {
        const data = dateMap.get(dateKey)!
        data.contacts++
      }
    })

    return Array.from(dateMap.entries())
      .map(([date, data]) => ({
        date: format(new Date(date), 'dd/MM'),
        ...data
      }))
  }, [leads, contacts, dateRange])

  // Region chart data
  const regionChartData = useMemo(() => {
    return regionMetrics
      .filter(r => QUALIFIED_REGIONS.includes(r.region))
      .slice(0, 10)
      .map(r => ({
        name: r.region,
        value: r.lead_count,
        color: '#FF1B1B'
      }))
  }, [regionMetrics])

  // Classification data
  const classificationData = useMemo(() => {
    return [
      { name: 'Quente', value: metrics?.hot_leads || 0, color: '#EF4444' },
      { name: 'Morno', value: metrics?.warm_leads || 0, color: '#F97316' },
      { name: 'Frio', value: metrics?.cold_leads || 0, color: '#3B82F6' },
    ]
  }, [metrics])

  // ASX Customer data
  const asxCustomerData = useMemo(() => {
    const asxCount = leads.filter(l => l.ja_compra_asx).length
    const newCount = leads.filter(l => l.ja_compra_asx === false).length
    return [
      { name: 'Ja compra ASX', value: asxCount, color: '#8B5CF6' },
      { name: 'Novo cliente', value: newCount, color: '#22C55E' },
    ]
  }, [leads])

  // Funnel data
  const funnelData = useMemo(() => {
    return [
      { label: 'Contatos', value: contacts.length, color: '#3467EF' },
      { label: 'Leads Criados', value: leads.length, color: '#F97316' },
      { label: 'Qualificados', value: leads.filter(l => l.qualified_at).length, color: '#22C55E' },
      { label: 'Quentes', value: leads.filter(l => l.class === 'quente').length, color: '#EF4444' },
    ]
  }, [contacts, leads])

  // Export report
  const handleExport = () => {
    const report = {
      generated_at: new Date().toISOString(),
      period: dateRange,
      metrics: {
        total_contacts: contacts.length,
        total_leads: leads.length,
        qualified_leads: leads.filter(l => l.qualified_at).length,
        conversion_rate: contacts.length > 0
          ? ((leads.filter(l => l.qualified_at).length / contacts.length) * 100).toFixed(2) + '%'
          : '0%',
        hot_leads: metrics?.hot_leads || 0,
        warm_leads: metrics?.warm_leads || 0,
        cold_leads: metrics?.cold_leads || 0,
        projected_revenue: metrics?.projected_revenue || 0,
      },
      by_agent: agentPerformance,
      by_region: regionMetrics,
    }

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `relatorio-asx-${format(new Date(), 'yyyy-MM-dd')}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (isLoading && !metrics) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-asx-red border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header
        title="Relatorios"
        subtitle="Analise de performance e metricas"
      />

      <div className="p-6 space-y-6">
        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 bg-asx-card rounded-lg p-1 border border-asx-border">
            {(['7d', '30d', '90d'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={cn(
                  'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                  dateRange === range
                    ? 'bg-asx-red text-white'
                    : 'text-asx-text-muted hover:text-asx-text'
                )}
              >
                {range === '7d' ? '7 dias' : range === '30d' ? '30 dias' : '90 dias'}
              </button>
            ))}
          </div>

          <Button variant="secondary" icon={Download} onClick={handleExport}>
            Exportar Relatorio
          </Button>
        </div>

        {/* Summary KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Taxa de Conversao"
            value={`${(metrics?.conversion_rate || 0).toFixed(1)}%`}
            icon={TrendingUp}
            color="green"
            subtitle="Contatos → Qualificados"
          />
          <KPICard
            title="Total de Contatos"
            value={contacts.length}
            icon={Users}
            color="blue"
          />
          <KPICard
            title="Leads Qualificados"
            value={leads.filter(l => l.qualified_at).length}
            icon={Target}
            color="orange"
          />
          <KPICard
            title="Receita Projetada"
            value={formatCurrency(metrics?.projected_revenue || 0)}
            icon={DollarSign}
            color="red"
          />
        </div>

        {/* Time Series Chart */}
        <AreaChartComponent
          data={timeSeriesData}
          title="Evolucao no Periodo"
          subtitle={`Ultimos ${dateRange === '7d' ? '7 dias' : dateRange === '30d' ? '30 dias' : '90 dias'}`}
          areas={[
            { dataKey: 'contacts', name: 'Contatos', color: '#3467EF' },
            { dataKey: 'leads', name: 'Leads', color: '#F97316' },
            { dataKey: 'qualified', name: 'Qualificados', color: '#22C55E' },
          ]}
        />

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FunnelChart data={funnelData} title="Funil de Conversao" />
          <PieChartComponent
            data={classificationData}
            title="Distribuicao por Classificacao"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BarChartComponent
            data={regionChartData}
            title="Leads por Regiao"
            subtitle="Estados do N/NE"
            layout="horizontal"
          />
          <PieChartComponent
            data={asxCustomerData}
            title="Clientes ASX vs Novos"
          />
        </div>

        {/* Agent Performance Table */}
        <Card>
          <CardHeader
            title="Performance por Vendedor"
            subtitle="Metricas detalhadas de cada vendedor"
          />
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-asx-border">
                    <th className="text-left text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Vendedor
                    </th>
                    <th className="text-center text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Total Leads
                    </th>
                    <th className="text-center text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Quentes
                    </th>
                    <th className="text-center text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Mornos
                    </th>
                    <th className="text-center text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Frios
                    </th>
                    <th className="text-center text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Score Medio
                    </th>
                    <th className="text-right text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Volume
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-asx-border">
                  {agentPerformance.map((agent) => (
                    <tr key={agent.agent_id} className="hover:bg-asx-card-hover">
                      <td className="px-4 py-3">
                        <p className="font-medium text-asx-text">{agent.agent_name}</p>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <p className="font-semibold text-asx-text">{agent.total_leads}</p>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-status-hot font-medium">{agent.hot_leads}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-status-warm font-medium">{agent.warm_leads}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="text-status-cold font-medium">{agent.cold_leads}</span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <p className="text-asx-text">{agent.avg_score.toFixed(0)}</p>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <p className="font-medium text-asx-text">{formatCurrency(agent.total_volume)}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
