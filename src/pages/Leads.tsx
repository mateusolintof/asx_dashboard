import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { LeadCard } from '@/components/cards/LeadCard'
import { LeadDetailModal } from '@/components/leads/LeadDetailModal'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useStore } from '@/stores/useStore'
import { BRAZILIAN_STATES, QUALIFIED_REGIONS } from '@/lib/utils'
import { Search, X, Download, LayoutGrid, List } from 'lucide-react'
import type { Lead } from '@/types'

export function Leads() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards')

  const {
    leads,
    agents,
    filters,
    isLoading,
    fetchLeads,
    fetchAgents,
    setFilters,
    clearFilters
  } = useStore()

  // Initialize filters from URL params
  useEffect(() => {
    const classParam = searchParams.get('class')
    if (classParam) {
      setFilters({ class: classParam as 'quente' | 'morno' | 'frio' })
    }
  }, [searchParams, setFilters])

  // Fetch data on mount and when filters change
  useEffect(() => {
    fetchLeads()
    fetchAgents()
  }, [fetchLeads, fetchAgents, filters])

  const classOptions = [
    { value: 'quente', label: 'Quente' },
    { value: 'morno', label: 'Morno' },
    { value: 'frio', label: 'Frio' },
  ]

  const regionOptions = QUALIFIED_REGIONS.map(uf => ({
    value: uf,
    label: `${uf} - ${BRAZILIAN_STATES[uf]}`
  }))

  const agentOptions = agents.map(a => ({
    value: String(a.id),
    label: a.name
  }))

  const asxCustomerOptions = [
    { value: 'true', label: 'Ja compra ASX' },
    { value: 'false', label: 'Novo cliente' },
  ]

  const handleClearFilters = () => {
    clearFilters()
    setSearchParams({})
  }

  const hasFilters = Object.values(filters).some(v => v !== null && v !== undefined && v !== '')

  // Export to CSV
  const handleExport = () => {
    const headers = ['Nome', 'Empresa', 'CNPJ', 'Regiao', 'Volume', 'Score', 'Classe', 'Vendedor', 'Data']
    const rows = leads.map(lead => [
      lead.contact?.name || '',
      lead.company?.trade_name || lead.company?.legal_name || '',
      lead.company?.cnpj || '',
      lead.regiao || '',
      lead.volume || '',
      lead.score?.toString() || '',
      lead.class || '',
      lead.assignment?.agent?.name || '',
      lead.qualified_at || lead.created_at
    ])

    const csv = [headers, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `leads-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen">
      <Header
        title="Leads"
        subtitle={`${leads.length} leads encontrados`}
      />

      <div className="p-6 space-y-6">
        {/* Filters */}
        <Card>
          <div className="flex flex-wrap gap-4 items-end">
            <div className="flex-1 min-w-[200px]">
              <Input
                icon={Search}
                placeholder="Buscar por nome, empresa ou CNPJ..."
                value={filters.search || ''}
                onChange={(e) => setFilters({ search: e.target.value })}
              />
            </div>

            <div className="w-40">
              <Select
                placeholder="Classificacao"
                options={classOptions}
                value={filters.class || ''}
                onChange={(e) => setFilters({ class: e.target.value as 'quente' | 'morno' | 'frio' || null })}
              />
            </div>

            <div className="w-48">
              <Select
                placeholder="Regiao"
                options={regionOptions}
                value={filters.region || ''}
                onChange={(e) => setFilters({ region: e.target.value || null })}
              />
            </div>

            <div className="w-40">
              <Select
                placeholder="Vendedor"
                options={agentOptions}
                value={filters.agent_id?.toString() || ''}
                onChange={(e) => setFilters({ agent_id: e.target.value ? parseInt(e.target.value) : null })}
              />
            </div>

            <div className="w-44">
              <Select
                placeholder="Cliente ASX"
                options={asxCustomerOptions}
                value={filters.ja_compra_asx === null || filters.ja_compra_asx === undefined ? '' : String(filters.ja_compra_asx)}
                onChange={(e) => setFilters({ ja_compra_asx: e.target.value === '' ? null : e.target.value === 'true' })}
              />
            </div>

            {hasFilters && (
              <Button variant="ghost" onClick={handleClearFilters} icon={X}>
                Limpar
              </Button>
            )}
          </div>
        </Card>

        {/* Actions Bar */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-asx-text-muted">
            Mostrando <span className="font-semibold text-asx-text">{leads.length}</span> leads
          </p>

          <div className="flex items-center gap-2">
            <Button variant="secondary" icon={Download} onClick={handleExport}>
              Exportar CSV
            </Button>
            <div className="flex items-center bg-asx-card rounded-lg border border-asx-border p-1">
              <button
                onClick={() => setViewMode('cards')}
                className={`p-2 rounded-md transition-colors ${viewMode === 'cards' ? 'bg-asx-red text-white' : 'text-asx-text-muted hover:text-asx-text'}`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-md transition-colors ${viewMode === 'table' ? 'bg-asx-red text-white' : 'text-asx-text-muted hover:text-asx-text'}`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-10 h-10 border-4 border-asx-red border-t-transparent rounded-full animate-spin" />
          </div>
        ) : leads.length === 0 ? (
          <Card className="py-12">
            <div className="text-center text-asx-text-muted">
              <p className="text-lg font-medium mb-2">Nenhum lead encontrado</p>
              <p className="text-sm">Tente ajustar os filtros de busca</p>
            </div>
          </Card>
        ) : viewMode === 'cards' ? (
          /* Cards View */
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {leads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onClick={() => setSelectedLead(lead)}
              />
            ))}
          </div>
        ) : (
          /* Table View */
          <Card padding="none" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-asx-border bg-asx-dark">
                    <th className="text-left text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Lead
                    </th>
                    <th className="text-left text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Empresa
                    </th>
                    <th className="text-left text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Regiao
                    </th>
                    <th className="text-left text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Volume
                    </th>
                    <th className="text-left text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Score
                    </th>
                    <th className="text-left text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Classe
                    </th>
                    <th className="text-left text-xs font-semibold text-asx-text-muted uppercase tracking-wider px-4 py-3">
                      Vendedor
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-asx-border">
                  {leads.map((lead) => {
                    const volume = lead.volume ? parseInt(lead.volume.replace(/\D/g, '')) || 0 : 0
                    return (
                      <tr
                        key={lead.id}
                        className="hover:bg-asx-card-hover cursor-pointer transition-colors"
                        onClick={() => setSelectedLead(lead)}
                      >
                        <td className="px-4 py-3">
                          <p className="text-sm font-medium text-asx-text">{lead.contact?.name || '-'}</p>
                          <p className="text-xs text-asx-text-muted">{lead.contact?.phone}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm text-asx-text">{lead.company?.trade_name || lead.company?.legal_name || '-'}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm text-asx-text">{lead.regiao || '-'}</p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm text-asx-text">
                            {volume > 0 ? `R$ ${volume.toLocaleString('pt-BR')}` : '-'}
                          </p>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm font-semibold text-asx-text">{lead.score || '-'}</p>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${
                            lead.class === 'quente' ? 'bg-status-hot/20 text-status-hot' :
                            lead.class === 'morno' ? 'bg-status-warm/20 text-status-warm' :
                            lead.class === 'frio' ? 'bg-status-cold/20 text-status-cold' :
                            'bg-asx-border text-asx-text-muted'
                          }`}>
                            {lead.class || '-'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <p className="text-sm text-asx-text">{lead.assignment?.agent?.name || '-'}</p>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        )}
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
