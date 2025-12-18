import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { KPICard } from '@/components/cards/KPICard'
import { ClassificationCard } from '@/components/cards/ClassificationCard'
import { ActivityCard } from '@/components/cards/ActivityCard'
import { FunnelChart } from '@/components/charts/FunnelChart'
import { BarChartComponent } from '@/components/charts/BarChartComponent'
import { PieChartComponent } from '@/components/charts/PieChartComponent'
import { useStore } from '@/stores/useStore'
import { formatCurrency } from '@/lib/supabase'
import {
  Users,
  UserCheck,
  TrendingUp,
  DollarSign,
  Bot,
  Target,
  Clock,
  Zap
} from 'lucide-react'

export function Dashboard() {
  const navigate = useNavigate()
  const {
    metrics,
    events,
    agentPerformance,
    regionMetrics,
    isLoading,
    fetchDashboardData
  } = useStore()

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  // Funnel data
  const funnelData = useMemo(() => {
    if (!metrics) return []
    return [
      { label: 'Contatos', value: metrics.total_contacts, color: '#3467EF' },
      { label: 'Leads', value: metrics.total_leads, color: '#F97316' },
      { label: 'Qualificados', value: metrics.qualified_leads, color: '#22C55E' },
    ]
  }, [metrics])

  // Region chart data
  const regionChartData = useMemo(() => {
    return regionMetrics.slice(0, 8).map(r => ({
      name: r.region,
      value: r.lead_count,
      color: '#FF1B1B'
    }))
  }, [regionMetrics])

  // Agent performance chart data
  const agentChartData = useMemo(() => {
    return agentPerformance.map(a => ({
      name: a.agent_name,
      value: a.total_leads,
      color: '#3467EF'
    }))
  }, [agentPerformance])

  // Classification pie data
  const classificationPieData = useMemo(() => {
    if (!metrics) return []
    return [
      { name: 'Quente', value: metrics.hot_leads, color: '#EF4444' },
      { name: 'Morno', value: metrics.warm_leads, color: '#F97316' },
      { name: 'Frio', value: metrics.cold_leads, color: '#3B82F6' },
    ]
  }, [metrics])

  // Calculate percentages for classification cards
  const getPercentage = (value: number) => {
    const total = (metrics?.hot_leads || 0) + (metrics?.warm_leads || 0) + (metrics?.cold_leads || 0)
    return total > 0 ? (value / total) * 100 : 0
  }

  const handleClassClick = (leadClass: string) => {
    navigate(`/leads?class=${leadClass}`)
  }

  if (isLoading && !metrics) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-asx-red border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-asx-text-muted">Carregando dados...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header
        title="Dashboard"
        subtitle={`${metrics?.today_leads || 0} leads qualificados hoje`}
      />

      <div className="p-6 space-y-6">
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total de Contatos"
            value={metrics?.total_contacts || 0}
            icon={Users}
            color="blue"
            subtitle="Todos os contatos"
          />
          <KPICard
            title="Leads Qualificados"
            value={metrics?.qualified_leads || 0}
            icon={UserCheck}
            color="green"
            trend={{ value: 12.5 }}
            subtitle="vs. semana passada"
          />
          <KPICard
            title="Taxa de Conversao"
            value={`${(metrics?.conversion_rate || 0).toFixed(1)}%`}
            icon={TrendingUp}
            color="orange"
            subtitle="Contatos → Qualificados"
          />
          <KPICard
            title="Receita Projetada"
            value={formatCurrency(metrics?.projected_revenue || 0)}
            icon={DollarSign}
            color="red"
            subtitle={`Media ${formatCurrency(metrics?.avg_volume || 0)}/lead`}
          />
        </div>

        {/* Classification Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ClassificationCard
            type="quente"
            count={metrics?.hot_leads || 0}
            percentage={getPercentage(metrics?.hot_leads || 0)}
            onClick={() => handleClassClick('quente')}
          />
          <ClassificationCard
            type="morno"
            count={metrics?.warm_leads || 0}
            percentage={getPercentage(metrics?.warm_leads || 0)}
            onClick={() => handleClassClick('morno')}
          />
          <ClassificationCard
            type="frio"
            count={metrics?.cold_leads || 0}
            percentage={getPercentage(metrics?.cold_leads || 0)}
            onClick={() => handleClassClick('frio')}
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FunnelChart data={funnelData} title="Funil de Conversao" />
          <PieChartComponent
            data={classificationPieData}
            title="Distribuicao por Classificacao"
            subtitle="Leads qualificados"
          />
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BarChartComponent
            data={regionChartData}
            title="Leads por Regiao"
            subtitle="Top 8 estados"
            layout="horizontal"
          />
          <BarChartComponent
            data={agentChartData}
            title="Performance por Vendedor"
            subtitle="Leads atribuidos"
            color="#3467EF"
          />
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* IA Performance */}
          <div className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-4">
            <KPICard
              title="Performance IA"
              value={`${(metrics?.conversion_rate || 0).toFixed(0)}%`}
              icon={Bot}
              color="purple"
              subtitle="Taxa de qualificacao"
            />
            <KPICard
              title="Leads Hoje"
              value={metrics?.today_leads || 0}
              icon={Target}
              color="green"
              subtitle="Qualificados"
            />
            <KPICard
              title="Em Atendimento"
              value={metrics?.pending_leads || 0}
              icon={Clock}
              color="orange"
              subtitle="Aguardando"
            />
            <KPICard
              title="Total Leads"
              value={metrics?.total_leads || 0}
              icon={Zap}
              color="red"
              subtitle="No periodo"
            />
          </div>

          {/* Activity Feed */}
          <ActivityCard events={events} />
        </div>
      </div>
    </div>
  )
}
