import { useEffect, useState, useMemo } from 'react'
import { Header } from '@/components/layout/Header'
import { Card, CardHeader, CardContent } from '@/components/ui/Card'
import { LeadCard } from '@/components/cards/LeadCard'
import { LeadDetailModal } from '@/components/leads/LeadDetailModal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { KPICard } from '@/components/cards/KPICard'
import { useStore } from '@/stores/useStore'
import { formatCurrency } from '@/lib/supabase'
import { cn, BRAZILIAN_STATES } from '@/lib/utils'
import {
  Search,
  Building2,
  ShoppingBag,
  Users,
  DollarSign,
  MapPin
} from 'lucide-react'
import type { Lead } from '@/types'

export function Clientes() {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [search, setSearch] = useState('')
  const [filterType, setFilterType] = useState<'all' | 'asx' | 'new'>('all')
  const [filterPerfil, setFilterPerfil] = useState<string>('')

  const { leads, isLoading, fetchDashboardData } = useStore()

  useEffect(() => {
    fetchDashboardData()
  }, [fetchDashboardData])

  // Filter only qualified leads (quente and morno)
  const qualifiedLeads = useMemo(() => {
    return leads.filter(l =>
      l.qualified_at && (l.class === 'quente' || l.class === 'morno')
    )
  }, [leads])

  // Apply filters
  const filteredLeads = useMemo(() => {
    return qualifiedLeads.filter(lead => {
      // Search filter
      if (search) {
        const searchLower = search.toLowerCase()
        const matchesSearch =
          lead.contact?.name?.toLowerCase().includes(searchLower) ||
          lead.company?.trade_name?.toLowerCase().includes(searchLower) ||
          lead.company?.legal_name?.toLowerCase().includes(searchLower) ||
          lead.company?.cnpj?.includes(search)
        if (!matchesSearch) return false
      }

      // ASX customer filter
      if (filterType === 'asx' && !lead.ja_compra_asx) return false
      if (filterType === 'new' && lead.ja_compra_asx) return false

      // Perfil filter
      if (filterPerfil && lead.perfil !== filterPerfil) return false

      return true
    })
  }, [qualifiedLeads, search, filterType, filterPerfil])

  // Calculate metrics
  const metrics = useMemo(() => {
    const totalVolume = filteredLeads.reduce((sum, l) => {
      const vol = l.volume ? parseInt(l.volume.replace(/\D/g, '')) || 0 : 0
      return sum + vol
    }, 0)

    const asxCustomers = filteredLeads.filter(l => l.ja_compra_asx).length
    const newCustomers = filteredLeads.filter(l => !l.ja_compra_asx).length

    // Group by region
    const byRegion = filteredLeads.reduce((acc, l) => {
      const region = l.regiao || 'N/A'
      acc[region] = (acc[region] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    // Group by perfil
    const byPerfil = filteredLeads.reduce((acc, l) => {
      const perfil = l.perfil || 'N/A'
      acc[perfil] = (acc[perfil] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      total: filteredLeads.length,
      totalVolume,
      asxCustomers,
      newCustomers,
      byRegion,
      byPerfil
    }
  }, [filteredLeads])

  const perfilOptions = [
    { value: '', label: 'Todos os perfis' },
    { value: 'revenda', label: 'Revenda' },
    { value: 'oficina', label: 'Oficina' },
    { value: 'representante', label: 'Representante' },
  ]

  if (isLoading && leads.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-asx-red border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header
        title="Clientes"
        subtitle="Base de leads qualificados (Quentes e Mornos)"
      />

      <div className="p-6 space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard
            title="Total Clientes"
            value={metrics.total}
            icon={Users}
            color="blue"
            subtitle="Quentes + Mornos"
          />
          <KPICard
            title="Volume Projetado"
            value={formatCurrency(metrics.totalVolume)}
            icon={DollarSign}
            color="red"
            subtitle="Total mensal"
          />
          <KPICard
            title="Clientes ASX"
            value={metrics.asxCustomers}
            icon={ShoppingBag}
            color="purple"
            subtitle="Ja compram ASX"
          />
          <KPICard
            title="Novos Clientes"
            value={metrics.newCustomers}
            icon={Building2}
            color="green"
            subtitle="Potenciais novos"
          />
        </div>

        {/* Filters */}
        <Card>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-[200px]">
              <Input
                icon={Search}
                placeholder="Buscar por nome, empresa ou CNPJ..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="flex items-center gap-2 bg-asx-dark rounded-lg p-1">
              <button
                onClick={() => setFilterType('all')}
                className={cn(
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  filterType === 'all'
                    ? 'bg-asx-red text-white'
                    : 'text-asx-text-muted hover:text-asx-text'
                )}
              >
                Todos
              </button>
              <button
                onClick={() => setFilterType('asx')}
                className={cn(
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  filterType === 'asx'
                    ? 'bg-asx-red text-white'
                    : 'text-asx-text-muted hover:text-asx-text'
                )}
              >
                Clientes ASX
              </button>
              <button
                onClick={() => setFilterType('new')}
                className={cn(
                  'px-3 py-1.5 rounded-md text-sm font-medium transition-colors',
                  filterType === 'new'
                    ? 'bg-asx-red text-white'
                    : 'text-asx-text-muted hover:text-asx-text'
                )}
              >
                Novos
              </button>
            </div>

            <div className="w-48">
              <Select
                options={perfilOptions}
                value={filterPerfil}
                onChange={(e) => setFilterPerfil(e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Distribution Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* By Region */}
          <Card>
            <CardHeader title="Por Regiao" subtitle="Distribuicao geografica" />
            <CardContent>
              <div className="space-y-2">
                {Object.entries(metrics.byRegion)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 8)
                  .map(([region, count]) => (
                    <div key={region} className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-asx-text-subtle" />
                      <span className="flex-1 text-sm text-asx-text">
                        {BRAZILIAN_STATES[region] || region}
                      </span>
                      <span className="text-sm font-semibold text-asx-text">{count}</span>
                      <span className="text-xs text-asx-text-muted">
                        ({((count / metrics.total) * 100).toFixed(1)}%)
                      </span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>

          {/* By Perfil */}
          <Card>
            <CardHeader title="Por Perfil" subtitle="Tipo de cliente" />
            <CardContent>
              <div className="space-y-2">
                {Object.entries(metrics.byPerfil)
                  .sort(([, a], [, b]) => b - a)
                  .map(([perfil, count]) => (
                    <div key={perfil} className="flex items-center gap-3">
                      <Building2 className="w-4 h-4 text-asx-text-subtle" />
                      <span className="flex-1 text-sm text-asx-text capitalize">
                        {perfil}
                      </span>
                      <span className="text-sm font-semibold text-asx-text">{count}</span>
                      <span className="text-xs text-asx-text-muted">
                        ({((count / metrics.total) * 100).toFixed(1)}%)
                      </span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Leads Grid */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-asx-text-muted">
              Mostrando <span className="font-semibold text-asx-text">{filteredLeads.length}</span> clientes
            </p>
          </div>

          {filteredLeads.length === 0 ? (
            <Card className="py-12">
              <div className="text-center text-asx-text-muted">
                <Building2 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">Nenhum cliente encontrado</p>
                <p className="text-sm">Tente ajustar os filtros de busca</p>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {filteredLeads.map((lead) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onClick={() => setSelectedLead(lead)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lead Detail Modal */}
      <LeadDetailModal
        lead={selectedLead}
        isOpen={!!selectedLead}
        onClose={() => setSelectedLead(null)}
      />
    </div>
  )
}
