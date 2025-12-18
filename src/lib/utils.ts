import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Get class color based on lead classification
export function getClassColor(leadClass: string | null): string {
  switch (leadClass) {
    case 'quente':
      return 'text-status-hot'
    case 'morno':
      return 'text-status-warm'
    case 'frio':
      return 'text-status-cold'
    default:
      return 'text-asx-text-muted'
  }
}

export function getClassBgColor(leadClass: string | null): string {
  switch (leadClass) {
    case 'quente':
      return 'bg-status-hot/20'
    case 'morno':
      return 'bg-status-warm/20'
    case 'frio':
      return 'bg-status-cold/20'
    default:
      return 'bg-asx-border'
  }
}

export function getClassLabel(leadClass: string | null): string {
  switch (leadClass) {
    case 'quente':
      return 'Quente'
    case 'morno':
      return 'Morno'
    case 'frio':
      return 'Frio'
    default:
      return 'N/A'
  }
}

// Get priority color
export function getPriorityColor(priority: string | null): string {
  switch (priority) {
    case 'urgent':
      return 'text-status-hot'
    case 'high':
      return 'text-status-warm'
    case 'medium':
      return 'text-status-cold'
    case 'low':
      return 'text-asx-text-muted'
    default:
      return 'text-asx-text-muted'
  }
}

// Brazilian states mapping
export const BRAZILIAN_STATES: Record<string, string> = {
  AC: 'Acre',
  AL: 'Alagoas',
  AM: 'Amazonas',
  AP: 'Amapá',
  BA: 'Bahia',
  CE: 'Ceará',
  DF: 'Distrito Federal',
  ES: 'Espírito Santo',
  GO: 'Goiás',
  MA: 'Maranhão',
  MG: 'Minas Gerais',
  MS: 'Mato Grosso do Sul',
  MT: 'Mato Grosso',
  PA: 'Pará',
  PB: 'Paraíba',
  PE: 'Pernambuco',
  PI: 'Piauí',
  PR: 'Paraná',
  RJ: 'Rio de Janeiro',
  RN: 'Rio Grande do Norte',
  RO: 'Rondônia',
  RR: 'Roraima',
  RS: 'Rio Grande do Sul',
  SC: 'Santa Catarina',
  SE: 'Sergipe',
  SP: 'São Paulo',
  TO: 'Tocantins',
}

// North and Northeast states (qualified regions)
export const QUALIFIED_REGIONS = [
  'AC', 'AM', 'AP', 'PA', 'RO', 'RR', 'TO', // Norte
  'AL', 'BA', 'CE', 'MA', 'PB', 'PE', 'PI', 'RN', 'SE', // Nordeste
]

// Format CNPJ
export function formatCNPJ(cnpj: string | null): string {
  if (!cnpj) return '-'
  const cleaned = cnpj.replace(/\D/g, '')
  if (cleaned.length !== 14) return cnpj
  return cleaned.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    '$1.$2.$3/$4-$5'
  )
}

// Format phone
export function formatPhone(phone: string | null): string {
  if (!phone) return '-'
  const cleaned = phone.replace(/\D/g, '')
  if (cleaned.length === 13) {
    // With country code: 5575999999999
    return cleaned.replace(
      /^(\d{2})(\d{2})(\d{5})(\d{4})$/,
      '+$1 ($2) $3-$4'
    )
  }
  if (cleaned.length === 11) {
    // Without country code: 75999999999
    return cleaned.replace(
      /^(\d{2})(\d{5})(\d{4})$/,
      '($1) $2-$3'
    )
  }
  return phone
}
