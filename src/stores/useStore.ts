import { create } from 'zustand'
import { supabase, parseVolume } from '@/lib/supabase'
import {
  USE_MOCK_DATA,
  mockLeads,
  mockAgents,
  mockContacts,
  mockEvents,
  mockIAMessages
} from '@/lib/mockData'
import type {
  Lead,
  Agent,
  Contact,
  Company,
  IAMessage,
  Event,
  DashboardMetrics,
  AgentPerformance,
  RegionMetrics,
  TimeSeriesData,
  LeadFilters
} from '@/types'

interface AppState {
  // Data
  leads: Lead[]
  agents: Agent[]
  contacts: Contact[]
  companies: Company[]
  iaMessages: IAMessage[]
  events: Event[]

  // Metrics
  metrics: DashboardMetrics | null
  agentPerformance: AgentPerformance[]
  regionMetrics: RegionMetrics[]
  timeSeriesData: TimeSeriesData[]

  // UI State
  isLoading: boolean
  error: string | null
  filters: LeadFilters

  // Actions
  fetchDashboardData: () => Promise<void>
  fetchLeads: () => Promise<void>
  fetchAgents: () => Promise<void>
  fetchLeadDetails: (leadId: string) => Promise<Lead | null>
  fetchLeadConversation: (phone: string) => Promise<IAMessage[]>
  setFilters: (filters: Partial<LeadFilters>) => void
  clearFilters: () => void
}

export const useStore = create<AppState>((set, get) => ({
  // Initial State
  leads: [],
  agents: [],
  contacts: [],
  companies: [],
  iaMessages: [],
  events: [],
  metrics: null,
  agentPerformance: [],
  regionMetrics: [],
  timeSeriesData: [],
  isLoading: false,
  error: null,
  filters: {},

  // Fetch all dashboard data
  fetchDashboardData: async () => {
    set({ isLoading: true, error: null })

    try {
      let leads: Lead[] = []
      let agents: Agent[] = []
      let contacts: Contact[] = []
      let events: Event[] = []

      if (USE_MOCK_DATA) {
        // Use mock data
        leads = mockLeads
        agents = mockAgents
        contacts = mockContacts
        events = mockEvents
      } else {
        // Fetch from Supabase
        const [
          leadsRes,
          agentsRes,
          contactsRes,
          eventsRes
        ] = await Promise.all([
          supabase
            .from('leads')
            .select(`
              *,
              contact:contacts(*),
              company:companies(*),
              assignment:assignments(*, agent:agents(*))
            `)
            .order('created_at', { ascending: false }),
          supabase.from('agents').select('*'),
          supabase.from('contacts').select('*'),
          supabase.from('events').select('*').order('created_at', { ascending: false }).limit(50)
        ])

        if (leadsRes.error) throw leadsRes.error
        if (agentsRes.error) throw agentsRes.error
        if (contactsRes.error) throw contactsRes.error
        if (eventsRes.error) throw eventsRes.error

        leads = leadsRes.data || []
        agents = agentsRes.data || []
        contacts = contactsRes.data || []
        events = eventsRes.data || []
      }

      // Calculate metrics
      const qualifiedLeads = leads.filter(l => l.qualified_at)
      const hotLeads = leads.filter(l => l.class === 'quente')
      const warmLeads = leads.filter(l => l.class === 'morno')
      const coldLeads = leads.filter(l => l.class === 'frio')

      const totalVolume = qualifiedLeads.reduce((sum, lead) => {
        return sum + parseVolume(lead.volume)
      }, 0)

      const avgVolume = qualifiedLeads.length > 0
        ? totalVolume / qualifiedLeads.length
        : 0

      const today = new Date().toISOString().split('T')[0]
      const todayLeads = leads.filter(l =>
        l.qualified_at?.startsWith(today)
      ).length

      const metrics: DashboardMetrics = {
        total_contacts: contacts.length,
        total_leads: leads.length,
        qualified_leads: qualifiedLeads.length,
        hot_leads: hotLeads.length,
        warm_leads: warmLeads.length,
        cold_leads: coldLeads.length,
        projected_revenue: totalVolume,
        avg_volume: avgVolume,
        conversion_rate: contacts.length > 0
          ? (qualifiedLeads.length / contacts.length) * 100
          : 0,
        today_leads: todayLeads,
        pending_leads: leads.filter(l => !l.qualified_at).length
      }

      // Calculate agent performance
      const agentPerformance: AgentPerformance[] = agents.map(agent => {
        const agentLeads = leads.filter(l =>
          l.assignment?.assignee_id === agent.id
        )
        return {
          agent_id: agent.id,
          agent_name: agent.name,
          total_leads: agentLeads.length,
          hot_leads: agentLeads.filter(l => l.class === 'quente').length,
          warm_leads: agentLeads.filter(l => l.class === 'morno').length,
          cold_leads: agentLeads.filter(l => l.class === 'frio').length,
          avg_score: agentLeads.length > 0
            ? agentLeads.reduce((sum, l) => sum + (l.score || 0), 0) / agentLeads.length
            : 0,
          total_volume: agentLeads.reduce((sum, l) => sum + parseVolume(l.volume), 0)
        }
      })

      // Calculate region metrics
      const regionMap = new Map<string, RegionMetrics>()
      leads.forEach(lead => {
        const region = lead.regiao || 'N/A'
        const existing = regionMap.get(region) || {
          region,
          lead_count: 0,
          qualified_count: 0,
          total_volume: 0
        }
        existing.lead_count++
        if (lead.qualified_at) existing.qualified_count++
        existing.total_volume += parseVolume(lead.volume)
        regionMap.set(region, existing)
      })
      const regionMetrics = Array.from(regionMap.values())
        .sort((a, b) => b.lead_count - a.lead_count)

      set({
        leads,
        agents,
        contacts,
        events,
        metrics,
        agentPerformance,
        regionMetrics,
        isLoading: false
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      set({
        error: error instanceof Error ? error.message : 'Erro ao carregar dados',
        isLoading: false
      })
    }
  },

  // Fetch leads with filters
  fetchLeads: async () => {
    const { filters } = get()
    set({ isLoading: true, error: null })

    try {
      let filteredLeads: Lead[] = []

      if (USE_MOCK_DATA) {
        // Use mock data with client-side filtering
        filteredLeads = [...mockLeads]

        if (filters.class) {
          filteredLeads = filteredLeads.filter(l => l.class === filters.class)
        }
        if (filters.region) {
          filteredLeads = filteredLeads.filter(l => l.regiao === filters.region)
        }
        if (filters.ja_compra_asx !== null && filters.ja_compra_asx !== undefined) {
          filteredLeads = filteredLeads.filter(l => l.ja_compra_asx === filters.ja_compra_asx)
        }
        if (filters.date_from) {
          filteredLeads = filteredLeads.filter(l => l.created_at >= filters.date_from!)
        }
        if (filters.date_to) {
          filteredLeads = filteredLeads.filter(l => l.created_at <= filters.date_to!)
        }
      } else {
        // Fetch from Supabase
        let query = supabase
          .from('leads')
          .select(`
            *,
            contact:contacts(*),
            company:companies(*),
            assignment:assignments(*, agent:agents(*))
          `)
          .order('created_at', { ascending: false })

        if (filters.class) {
          query = query.eq('class', filters.class)
        }
        if (filters.region) {
          query = query.eq('regiao', filters.region)
        }
        if (filters.ja_compra_asx !== null && filters.ja_compra_asx !== undefined) {
          query = query.eq('ja_compra_asx', filters.ja_compra_asx)
        }
        if (filters.date_from) {
          query = query.gte('created_at', filters.date_from)
        }
        if (filters.date_to) {
          query = query.lte('created_at', filters.date_to)
        }

        const { data, error } = await query

        if (error) throw error

        filteredLeads = data || []
      }

      // Client-side filtering for search and agent
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        filteredLeads = filteredLeads.filter(lead =>
          lead.contact?.name?.toLowerCase().includes(searchLower) ||
          lead.company?.trade_name?.toLowerCase().includes(searchLower) ||
          lead.company?.legal_name?.toLowerCase().includes(searchLower) ||
          lead.company?.cnpj?.includes(filters.search!)
        )
      }

      if (filters.agent_id) {
        filteredLeads = filteredLeads.filter(lead =>
          lead.assignment?.assignee_id === filters.agent_id
        )
      }

      set({ leads: filteredLeads, isLoading: false })
    } catch (error) {
      console.error('Error fetching leads:', error)
      set({
        error: error instanceof Error ? error.message : 'Erro ao carregar leads',
        isLoading: false
      })
    }
  },

  // Fetch agents
  fetchAgents: async () => {
    try {
      if (USE_MOCK_DATA) {
        set({ agents: mockAgents })
        return
      }

      const { data, error } = await supabase
        .from('agents')
        .select('*')
        .order('name')

      if (error) throw error
      set({ agents: data || [] })
    } catch (error) {
      console.error('Error fetching agents:', error)
    }
  },

  // Fetch lead details
  fetchLeadDetails: async (leadId: string) => {
    try {
      if (USE_MOCK_DATA) {
        return mockLeads.find(l => l.id === leadId) || null
      }

      const { data, error } = await supabase
        .from('leads')
        .select(`
          *,
          contact:contacts(*),
          company:companies(*),
          assignment:assignments(*, agent:agents(*))
        `)
        .eq('id', leadId)
        .single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error fetching lead details:', error)
      return null
    }
  },

  // Fetch lead conversation
  fetchLeadConversation: async (phone: string) => {
    try {
      if (USE_MOCK_DATA) {
        return mockIAMessages
          .filter(m => m.phone === phone)
          .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime())
      }

      const { data, error } = await supabase
        .from('ia_messages')
        .select('*')
        .eq('phone', phone)
        .order('created_at', { ascending: true })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching conversation:', error)
      return []
    }
  },

  // Set filters
  setFilters: (newFilters) => {
    set(state => ({
      filters: { ...state.filters, ...newFilters }
    }))
  },

  // Clear filters
  clearFilters: () => {
    set({ filters: {} })
  }
}))
