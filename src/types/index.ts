// Database Types
export interface Contact {
  id: string
  phone: string
  name: string | null
  chatwoot_contact_id: number | null
  created_at: string
}

export interface Company {
  id: string
  cnpj: string
  legal_name: string | null
  trade_name: string | null
  cnae: string | null
  state: string | null
  city: string | null
  size: string | null
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  contact_id: string
  company_id: string
  perfil: string | null
  regiao: string | null
  volume: string | null
  score: number | null
  class: 'quente' | 'morno' | 'frio' | null
  priority: 'urgent' | 'high' | 'medium' | 'low' | null
  qualified_at: string | null
  ja_compra_asx: boolean | null
  fornecedor_atual: string | null
  created_at: string
  // Joined fields
  contact?: Contact
  company?: Company
  assignment?: Assignment
}

export interface Agent {
  id: number
  name: string
  phone: string
  inbox_id: number
  team_id: number
  created_at: string
}

export interface Assignment {
  id: string
  lead_id: string
  assignee_id: number
  assigned_at: string
  created_at: string
  // Joined fields
  agent?: Agent
}

export interface IAMessage {
  id: string
  phone: string
  direction: 'user' | 'assistant'
  content: string | null
  session_id: string | null
  created_at: string
}

export interface Event {
  id: string
  type: string
  payload: Record<string, unknown>
  created_at: string
}

export interface Conversation {
  id: string
  chatwoot_conversation_id: number | null
  lead_id: string | null
  status: string | null
  created_at: string
}

export interface Message {
  id: string
  conversation_id: string
  sender_type: 'user' | 'agent' | 'ia'
  sender_id: string | null
  content: string | null
  created_at: string
}

// Analytics Types
export interface DashboardMetrics {
  total_contacts: number
  total_leads: number
  qualified_leads: number
  hot_leads: number
  warm_leads: number
  cold_leads: number
  projected_revenue: number
  avg_volume: number
  conversion_rate: number
  today_leads: number
  pending_leads: number
}

export interface AgentPerformance {
  agent_id: number
  agent_name: string
  total_leads: number
  hot_leads: number
  warm_leads: number
  cold_leads: number
  avg_score: number
  total_volume: number
}

export interface RegionMetrics {
  region: string
  lead_count: number
  qualified_count: number
  total_volume: number
}

export interface TimeSeriesData {
  date: string
  leads: number
  qualified: number
  contacts: number
}

export interface FunnelData {
  stage: string
  value: number
  percentage: number
}

// Filter Types
export interface LeadFilters {
  class?: 'quente' | 'morno' | 'frio' | null
  region?: string | null
  agent_id?: number | null
  ja_compra_asx?: boolean | null
  date_from?: string | null
  date_to?: string | null
  search?: string | null
}

// UI Types
export type ViewMode = 'cards' | 'table'

export interface NavItem {
  label: string
  path: string
  icon: React.ComponentType<{ className?: string }>
}
