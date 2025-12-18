import type {
  Lead,
  Agent,
  Contact,
  Company,
  IAMessage,
  Event
} from '@/types'

// Agents (Vendedores)
export const mockAgents: Agent[] = [
  {
    id: 2,
    name: 'Queila Santos',
    phone: '5575991803083',
    inbox_id: 2,
    team_id: 1,
    created_at: '2024-12-01T10:00:00Z'
  },
  {
    id: 3,
    name: 'Tiago Oliveira',
    phone: '5575999216589',
    inbox_id: 3,
    team_id: 1,
    created_at: '2024-12-01T10:00:00Z'
  }
]

// Contacts
export const mockContacts: Contact[] = [
  { id: 'c1', phone: '5585999001001', name: 'Carlos Alberto', chatwoot_contact_id: 101, created_at: '2024-12-10T08:30:00Z' },
  { id: 'c2', phone: '5571988002002', name: 'Maria Souza', chatwoot_contact_id: 102, created_at: '2024-12-10T09:15:00Z' },
  { id: 'c3', phone: '5581977003003', name: 'Jose Ferreira', chatwoot_contact_id: 103, created_at: '2024-12-11T10:20:00Z' },
  { id: 'c4', phone: '5598966004004', name: 'Ana Paula Lima', chatwoot_contact_id: 104, created_at: '2024-12-11T14:45:00Z' },
  { id: 'c5', phone: '5592955005005', name: 'Roberto Alves', chatwoot_contact_id: 105, created_at: '2024-12-12T08:00:00Z' },
  { id: 'c6', phone: '5586944006006', name: 'Fernanda Costa', chatwoot_contact_id: 106, created_at: '2024-12-12T11:30:00Z' },
  { id: 'c7', phone: '5583933007007', name: 'Pedro Henrique', chatwoot_contact_id: 107, created_at: '2024-12-13T09:00:00Z' },
  { id: 'c8', phone: '5579922008008', name: 'Juliana Martins', chatwoot_contact_id: 108, created_at: '2024-12-13T15:20:00Z' },
  { id: 'c9', phone: '5584911009009', name: 'Lucas Rodrigues', chatwoot_contact_id: 109, created_at: '2024-12-14T07:45:00Z' },
  { id: 'c10', phone: '5582900010010', name: 'Camila Nascimento', chatwoot_contact_id: 110, created_at: '2024-12-14T12:00:00Z' },
  { id: 'c11', phone: '5591899011011', name: 'Marcos Vinicius', chatwoot_contact_id: 111, created_at: '2024-12-15T08:30:00Z' },
  { id: 'c12', phone: '5573888012012', name: 'Beatriz Gomes', chatwoot_contact_id: 112, created_at: '2024-12-15T10:15:00Z' },
  { id: 'c13', phone: '5587877013013', name: 'Rafael Santos', chatwoot_contact_id: 113, created_at: '2024-12-16T09:00:00Z' },
  { id: 'c14', phone: '5589866014014', name: 'Patricia Oliveira', chatwoot_contact_id: 114, created_at: '2024-12-16T14:30:00Z' },
  { id: 'c15', phone: '5574855015015', name: 'Andre Silva', chatwoot_contact_id: 115, created_at: '2024-12-17T08:00:00Z' },
  { id: 'c16', phone: '5588844016016', name: 'Larissa Mendes', chatwoot_contact_id: 116, created_at: '2024-12-17T11:45:00Z' },
  { id: 'c17', phone: '5593833017017', name: 'Thiago Pereira', chatwoot_contact_id: 117, created_at: '2024-12-17T16:00:00Z' },
  { id: 'c18', phone: '5577822018018', name: 'Amanda Ribeiro', chatwoot_contact_id: 118, created_at: '2024-12-18T07:30:00Z' },
  { id: 'c19', phone: '5594811019019', name: 'Diego Carvalho', chatwoot_contact_id: 119, created_at: '2024-12-18T09:45:00Z' },
  { id: 'c20', phone: '5576800020020', name: 'Vanessa Araujo', chatwoot_contact_id: 120, created_at: '2024-12-18T13:00:00Z' }
]

// Companies
export const mockCompanies: Company[] = [
  { id: 'e1', cnpj: '12345678000101', legal_name: 'Iluminacao Fortaleza LTDA', trade_name: 'LuzCe', cnae: '4754-7/01', state: 'CE', city: 'Fortaleza', size: 'Medio', created_at: '2024-12-10T08:30:00Z', updated_at: '2024-12-10T08:30:00Z' },
  { id: 'e2', cnpj: '23456789000102', legal_name: 'Eletrica Salvador SA', trade_name: 'ElectroBahia', cnae: '4754-7/01', state: 'BA', city: 'Salvador', size: 'Grande', created_at: '2024-12-10T09:15:00Z', updated_at: '2024-12-10T09:15:00Z' },
  { id: 'e3', cnpj: '34567890000103', legal_name: 'Comercio de Lampadas PE LTDA', trade_name: 'LuzRecife', cnae: '4754-7/01', state: 'PE', city: 'Recife', size: 'Pequeno', created_at: '2024-12-11T10:20:00Z', updated_at: '2024-12-11T10:20:00Z' },
  { id: 'e4', cnpj: '45678901000104', legal_name: 'Norte Iluminacao EIRELI', trade_name: 'NorteLuz', cnae: '4754-7/01', state: 'PA', city: 'Belem', size: 'Medio', created_at: '2024-12-11T14:45:00Z', updated_at: '2024-12-11T14:45:00Z' },
  { id: 'e5', cnpj: '56789012000105', legal_name: 'Amazonas LED Comercio', trade_name: 'AmazonLED', cnae: '4754-7/01', state: 'AM', city: 'Manaus', size: 'Grande', created_at: '2024-12-12T08:00:00Z', updated_at: '2024-12-12T08:00:00Z' },
  { id: 'e6', cnpj: '67890123000106', legal_name: 'Piaui Materiais Eletricos', trade_name: 'EletricaPI', cnae: '4754-7/01', state: 'PI', city: 'Teresina', size: 'Pequeno', created_at: '2024-12-12T11:30:00Z', updated_at: '2024-12-12T11:30:00Z' },
  { id: 'e7', cnpj: '78901234000107', legal_name: 'Paraiba Iluminacao LTDA', trade_name: 'ParaLuz', cnae: '4754-7/01', state: 'PB', city: 'Joao Pessoa', size: 'Medio', created_at: '2024-12-13T09:00:00Z', updated_at: '2024-12-13T09:00:00Z' },
  { id: 'e8', cnpj: '89012345000108', legal_name: 'Sergipe Comercio Eletrico', trade_name: 'SergipeLuz', cnae: '4754-7/01', state: 'SE', city: 'Aracaju', size: 'Pequeno', created_at: '2024-12-13T15:20:00Z', updated_at: '2024-12-13T15:20:00Z' },
  { id: 'e9', cnpj: '90123456000109', legal_name: 'RN Distribuidora de Lampadas', trade_name: 'NatalLED', cnae: '4754-7/01', state: 'RN', city: 'Natal', size: 'Medio', created_at: '2024-12-14T07:45:00Z', updated_at: '2024-12-14T07:45:00Z' },
  { id: 'e10', cnpj: '01234567000110', legal_name: 'Alagoas Eletrica EIRELI', trade_name: 'AlagoasLuz', cnae: '4754-7/01', state: 'AL', city: 'Maceio', size: 'Pequeno', created_at: '2024-12-14T12:00:00Z', updated_at: '2024-12-14T12:00:00Z' },
  { id: 'e11', cnpj: '11234567000111', legal_name: 'Para LED Distribuidora', trade_name: 'ParaLED', cnae: '4754-7/01', state: 'PA', city: 'Santarem', size: 'Medio', created_at: '2024-12-15T08:30:00Z', updated_at: '2024-12-15T08:30:00Z' },
  { id: 'e12', cnpj: '22345678000112', legal_name: 'Bahia Interior Eletrica', trade_name: 'BahiaLuz', cnae: '4754-7/01', state: 'BA', city: 'Feira de Santana', size: 'Grande', created_at: '2024-12-15T10:15:00Z', updated_at: '2024-12-15T10:15:00Z' },
  { id: 'e13', cnpj: '33456789000113', legal_name: 'Maranhao Iluminacao LTDA', trade_name: 'MALuz', cnae: '4754-7/01', state: 'MA', city: 'Sao Luis', size: 'Medio', created_at: '2024-12-16T09:00:00Z', updated_at: '2024-12-16T09:00:00Z' },
  { id: 'e14', cnpj: '44567890000114', legal_name: 'Tocantins Materiais Eletricos', trade_name: 'TocLuz', cnae: '4754-7/01', state: 'TO', city: 'Palmas', size: 'Pequeno', created_at: '2024-12-16T14:30:00Z', updated_at: '2024-12-16T14:30:00Z' },
  { id: 'e15', cnpj: '55678901000115', legal_name: 'Ceara LED Center', trade_name: 'CELed', cnae: '4754-7/01', state: 'CE', city: 'Juazeiro do Norte', size: 'Medio', created_at: '2024-12-17T08:00:00Z', updated_at: '2024-12-17T08:00:00Z' },
  { id: 'e16', cnpj: '66789012000116', legal_name: 'Pernambuco Iluminacao SA', trade_name: 'PELight', cnae: '4754-7/01', state: 'PE', city: 'Caruaru', size: 'Grande', created_at: '2024-12-17T11:45:00Z', updated_at: '2024-12-17T11:45:00Z' },
  { id: 'e17', cnpj: '77890123000117', legal_name: 'Rondonia Eletrica LTDA', trade_name: 'ROLuz', cnae: '4754-7/01', state: 'RO', city: 'Porto Velho', size: 'Pequeno', created_at: '2024-12-17T16:00:00Z', updated_at: '2024-12-17T16:00:00Z' },
  { id: 'e18', cnpj: '88901234000118', legal_name: 'Acre Iluminacao Comercio', trade_name: 'AcreLED', cnae: '4754-7/01', state: 'AC', city: 'Rio Branco', size: 'Pequeno', created_at: '2024-12-18T07:30:00Z', updated_at: '2024-12-18T07:30:00Z' },
  { id: 'e19', cnpj: '99012345000119', legal_name: 'Roraima Eletricos EIRELI', trade_name: 'RRLuz', cnae: '4754-7/01', state: 'RR', city: 'Boa Vista', size: 'Pequeno', created_at: '2024-12-18T09:45:00Z', updated_at: '2024-12-18T09:45:00Z' },
  { id: 'e20', cnpj: '10123456000120', legal_name: 'Amapa Distribuidora LED', trade_name: 'APLuz', cnae: '4754-7/01', state: 'AP', city: 'Macapa', size: 'Pequeno', created_at: '2024-12-18T13:00:00Z', updated_at: '2024-12-18T13:00:00Z' }
]

// Leads
export const mockLeads: Lead[] = [
  // Hot leads (Quentes)
  {
    id: 'l1', contact_id: 'c1', company_id: 'e1', perfil: 'distribuidor', regiao: 'Nordeste', volume: '150000',
    score: 95, class: 'quente', priority: 'urgent', qualified_at: '2024-12-10T09:00:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Ourolux', created_at: '2024-12-10T08:30:00Z',
    contact: mockContacts[0], company: mockCompanies[0],
    assignment: { id: 'a1', lead_id: 'l1', assignee_id: 2, assigned_at: '2024-12-10T09:05:00Z', created_at: '2024-12-10T09:05:00Z', agent: mockAgents[0] }
  },
  {
    id: 'l2', contact_id: 'c2', company_id: 'e2', perfil: 'revendedor', regiao: 'Nordeste', volume: '280000',
    score: 92, class: 'quente', priority: 'urgent', qualified_at: '2024-12-10T10:00:00Z', ja_compra_asx: true,
    fornecedor_atual: null, created_at: '2024-12-10T09:15:00Z',
    contact: mockContacts[1], company: mockCompanies[1],
    assignment: { id: 'a2', lead_id: 'l2', assignee_id: 3, assigned_at: '2024-12-10T10:05:00Z', created_at: '2024-12-10T10:05:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l5', contact_id: 'c5', company_id: 'e5', perfil: 'distribuidor', regiao: 'Norte', volume: '320000',
    score: 90, class: 'quente', priority: 'high', qualified_at: '2024-12-12T09:00:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Intral', created_at: '2024-12-12T08:00:00Z',
    contact: mockContacts[4], company: mockCompanies[4],
    assignment: { id: 'a5', lead_id: 'l5', assignee_id: 2, assigned_at: '2024-12-12T09:05:00Z', created_at: '2024-12-12T09:05:00Z', agent: mockAgents[0] }
  },
  {
    id: 'l12', contact_id: 'c12', company_id: 'e12', perfil: 'revendedor', regiao: 'Nordeste', volume: '190000',
    score: 88, class: 'quente', priority: 'high', qualified_at: '2024-12-15T11:00:00Z', ja_compra_asx: true,
    fornecedor_atual: null, created_at: '2024-12-15T10:15:00Z',
    contact: mockContacts[11], company: mockCompanies[11],
    assignment: { id: 'a12', lead_id: 'l12', assignee_id: 3, assigned_at: '2024-12-15T11:05:00Z', created_at: '2024-12-15T11:05:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l16', contact_id: 'c16', company_id: 'e16', perfil: 'distribuidor', regiao: 'Nordeste', volume: '420000',
    score: 94, class: 'quente', priority: 'urgent', qualified_at: '2024-12-17T12:30:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Philips', created_at: '2024-12-17T11:45:00Z',
    contact: mockContacts[15], company: mockCompanies[15],
    assignment: { id: 'a16', lead_id: 'l16', assignee_id: 2, assigned_at: '2024-12-17T12:35:00Z', created_at: '2024-12-17T12:35:00Z', agent: mockAgents[0] }
  },
  // Warm leads (Mornos)
  {
    id: 'l3', contact_id: 'c3', company_id: 'e3', perfil: 'lojista', regiao: 'Nordeste', volume: '45000',
    score: 72, class: 'morno', priority: 'medium', qualified_at: '2024-12-11T11:00:00Z', ja_compra_asx: false,
    fornecedor_atual: 'G-Light', created_at: '2024-12-11T10:20:00Z',
    contact: mockContacts[2], company: mockCompanies[2],
    assignment: { id: 'a3', lead_id: 'l3', assignee_id: 2, assigned_at: '2024-12-11T11:05:00Z', created_at: '2024-12-11T11:05:00Z', agent: mockAgents[0] }
  },
  {
    id: 'l4', contact_id: 'c4', company_id: 'e4', perfil: 'distribuidor', regiao: 'Norte', volume: '85000',
    score: 68, class: 'morno', priority: 'medium', qualified_at: '2024-12-11T15:30:00Z', ja_compra_asx: true,
    fornecedor_atual: null, created_at: '2024-12-11T14:45:00Z',
    contact: mockContacts[3], company: mockCompanies[3],
    assignment: { id: 'a4', lead_id: 'l4', assignee_id: 3, assigned_at: '2024-12-11T15:35:00Z', created_at: '2024-12-11T15:35:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l7', contact_id: 'c7', company_id: 'e7', perfil: 'revendedor', regiao: 'Nordeste', volume: '62000',
    score: 75, class: 'morno', priority: 'medium', qualified_at: '2024-12-13T10:00:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Avant', created_at: '2024-12-13T09:00:00Z',
    contact: mockContacts[6], company: mockCompanies[6],
    assignment: { id: 'a7', lead_id: 'l7', assignee_id: 2, assigned_at: '2024-12-13T10:05:00Z', created_at: '2024-12-13T10:05:00Z', agent: mockAgents[0] }
  },
  {
    id: 'l9', contact_id: 'c9', company_id: 'e9', perfil: 'lojista', regiao: 'Nordeste', volume: '55000',
    score: 70, class: 'morno', priority: 'medium', qualified_at: '2024-12-14T08:30:00Z', ja_compra_asx: true,
    fornecedor_atual: null, created_at: '2024-12-14T07:45:00Z',
    contact: mockContacts[8], company: mockCompanies[8],
    assignment: { id: 'a9', lead_id: 'l9', assignee_id: 3, assigned_at: '2024-12-14T08:35:00Z', created_at: '2024-12-14T08:35:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l11', contact_id: 'c11', company_id: 'e11', perfil: 'distribuidor', regiao: 'Norte', volume: '98000',
    score: 74, class: 'morno', priority: 'medium', qualified_at: '2024-12-15T09:15:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Osram', created_at: '2024-12-15T08:30:00Z',
    contact: mockContacts[10], company: mockCompanies[10],
    assignment: { id: 'a11', lead_id: 'l11', assignee_id: 2, assigned_at: '2024-12-15T09:20:00Z', created_at: '2024-12-15T09:20:00Z', agent: mockAgents[0] }
  },
  {
    id: 'l13', contact_id: 'c13', company_id: 'e13', perfil: 'revendedor', regiao: 'Nordeste', volume: '72000',
    score: 71, class: 'morno', priority: 'medium', qualified_at: '2024-12-16T10:00:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Taschibra', created_at: '2024-12-16T09:00:00Z',
    contact: mockContacts[12], company: mockCompanies[12],
    assignment: { id: 'a13', lead_id: 'l13', assignee_id: 3, assigned_at: '2024-12-16T10:05:00Z', created_at: '2024-12-16T10:05:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l15', contact_id: 'c15', company_id: 'e15', perfil: 'lojista', regiao: 'Nordeste', volume: '48000',
    score: 69, class: 'morno', priority: 'low', qualified_at: '2024-12-17T09:00:00Z', ja_compra_asx: true,
    fornecedor_atual: null, created_at: '2024-12-17T08:00:00Z',
    contact: mockContacts[14], company: mockCompanies[14],
    assignment: { id: 'a15', lead_id: 'l15', assignee_id: 2, assigned_at: '2024-12-17T09:05:00Z', created_at: '2024-12-17T09:05:00Z', agent: mockAgents[0] }
  },
  // Cold leads (Frios)
  {
    id: 'l6', contact_id: 'c6', company_id: 'e6', perfil: 'lojista', regiao: 'Nordeste', volume: '18000',
    score: 45, class: 'frio', priority: 'low', qualified_at: '2024-12-12T12:00:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Empalux', created_at: '2024-12-12T11:30:00Z',
    contact: mockContacts[5], company: mockCompanies[5],
    assignment: { id: 'a6', lead_id: 'l6', assignee_id: 3, assigned_at: '2024-12-12T12:05:00Z', created_at: '2024-12-12T12:05:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l8', contact_id: 'c8', company_id: 'e8', perfil: 'lojista', regiao: 'Nordeste', volume: '22000',
    score: 48, class: 'frio', priority: 'low', qualified_at: '2024-12-13T16:00:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Kian', created_at: '2024-12-13T15:20:00Z',
    contact: mockContacts[7], company: mockCompanies[7],
    assignment: { id: 'a8', lead_id: 'l8', assignee_id: 2, assigned_at: '2024-12-13T16:05:00Z', created_at: '2024-12-13T16:05:00Z', agent: mockAgents[0] }
  },
  {
    id: 'l10', contact_id: 'c10', company_id: 'e10', perfil: 'lojista', regiao: 'Nordeste', volume: '15000',
    score: 42, class: 'frio', priority: 'low', qualified_at: '2024-12-14T12:45:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Bronzearte', created_at: '2024-12-14T12:00:00Z',
    contact: mockContacts[9], company: mockCompanies[9],
    assignment: { id: 'a10', lead_id: 'l10', assignee_id: 3, assigned_at: '2024-12-14T12:50:00Z', created_at: '2024-12-14T12:50:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l14', contact_id: 'c14', company_id: 'e14', perfil: 'lojista', regiao: 'Norte', volume: '12000',
    score: 38, class: 'frio', priority: 'low', qualified_at: '2024-12-16T15:15:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Blumenau', created_at: '2024-12-16T14:30:00Z',
    contact: mockContacts[13], company: mockCompanies[13],
    assignment: { id: 'a14', lead_id: 'l14', assignee_id: 2, assigned_at: '2024-12-16T15:20:00Z', created_at: '2024-12-16T15:20:00Z', agent: mockAgents[0] }
  },
  {
    id: 'l17', contact_id: 'c17', company_id: 'e17', perfil: 'lojista', regiao: 'Norte', volume: '25000',
    score: 52, class: 'frio', priority: 'low', qualified_at: '2024-12-17T17:00:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Lorenzetti', created_at: '2024-12-17T16:00:00Z',
    contact: mockContacts[16], company: mockCompanies[16],
    assignment: { id: 'a17', lead_id: 'l17', assignee_id: 3, assigned_at: '2024-12-17T17:05:00Z', created_at: '2024-12-17T17:05:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l18', contact_id: 'c18', company_id: 'e18', perfil: 'lojista', regiao: 'Norte', volume: '8000',
    score: 35, class: 'frio', priority: 'low', qualified_at: '2024-12-18T08:15:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Ourolux', created_at: '2024-12-18T07:30:00Z',
    contact: mockContacts[17], company: mockCompanies[17],
    assignment: { id: 'a18', lead_id: 'l18', assignee_id: 2, assigned_at: '2024-12-18T08:20:00Z', created_at: '2024-12-18T08:20:00Z', agent: mockAgents[0] }
  },
  {
    id: 'l19', contact_id: 'c19', company_id: 'e19', perfil: 'lojista', regiao: 'Norte', volume: '10000',
    score: 40, class: 'frio', priority: 'low', qualified_at: '2024-12-18T10:30:00Z', ja_compra_asx: false,
    fornecedor_atual: 'G-Light', created_at: '2024-12-18T09:45:00Z',
    contact: mockContacts[18], company: mockCompanies[18],
    assignment: { id: 'a19', lead_id: 'l19', assignee_id: 3, assigned_at: '2024-12-18T10:35:00Z', created_at: '2024-12-18T10:35:00Z', agent: mockAgents[1] }
  },
  {
    id: 'l20', contact_id: 'c20', company_id: 'e20', perfil: 'lojista', regiao: 'Norte', volume: '14000',
    score: 44, class: 'frio', priority: 'low', qualified_at: '2024-12-18T13:45:00Z', ja_compra_asx: false,
    fornecedor_atual: 'Intral', created_at: '2024-12-18T13:00:00Z',
    contact: mockContacts[19], company: mockCompanies[19],
    assignment: { id: 'a20', lead_id: 'l20', assignee_id: 2, assigned_at: '2024-12-18T13:50:00Z', created_at: '2024-12-18T13:50:00Z', agent: mockAgents[0] }
  }
]

// IA Messages (Conversas com o Joao)
export const mockIAMessages: IAMessage[] = [
  // Conversa 1 - Lead Quente (Carlos Alberto)
  { id: 'm1', phone: '5585999001001', direction: 'assistant', content: 'Ola! Sou o Joao, assistente virtual da ASX Iluminacao. Notei seu interesse em nossos produtos LED. Posso ajuda-lo a encontrar as melhores solucoes em iluminacao para seu negocio?', session_id: 's1', created_at: '2024-12-10T08:30:00Z' },
  { id: 'm2', phone: '5585999001001', direction: 'user', content: 'Ola Joao! Sim, tenho uma distribuidora aqui em Fortaleza e estou procurando novos fornecedores de LED', session_id: 's1', created_at: '2024-12-10T08:31:00Z' },
  { id: 'm3', phone: '5585999001001', direction: 'assistant', content: 'Excelente! Fortaleza e uma regiao muito importante para nos. Qual o volume medio mensal de compras da sua distribuidora?', session_id: 's1', created_at: '2024-12-10T08:31:30Z' },
  { id: 'm4', phone: '5585999001001', direction: 'user', content: 'Trabalhamos com cerca de R$ 150 mil por mes em iluminacao LED', session_id: 's1', created_at: '2024-12-10T08:32:00Z' },
  { id: 'm5', phone: '5585999001001', direction: 'assistant', content: 'Otimo volume! Voce ja trabalha com alguma marca especifica atualmente?', session_id: 's1', created_at: '2024-12-10T08:32:30Z' },
  { id: 'm6', phone: '5585999001001', direction: 'user', content: 'Sim, atualmente trabalho com a Ourolux, mas estou aberto a novas opcoes', session_id: 's1', created_at: '2024-12-10T08:33:00Z' },
  { id: 'm7', phone: '5585999001001', direction: 'assistant', content: 'Entendi! A ASX oferece produtos de alta qualidade com precos muito competitivos. Poderia me informar o CNPJ da empresa para eu verificar as melhores condicoes para voce?', session_id: 's1', created_at: '2024-12-10T08:33:30Z' },
  { id: 'm8', phone: '5585999001001', direction: 'user', content: '12.345.678/0001-01', session_id: 's1', created_at: '2024-12-10T08:34:00Z' },
  { id: 'm9', phone: '5585999001001', direction: 'assistant', content: 'Perfeito! Encontrei sua empresa: Iluminacao Fortaleza LTDA. Vou transferir seu contato para nossa vendedora Queila Santos, que vai entrar em contato com voce em breve com uma proposta personalizada!', session_id: 's1', created_at: '2024-12-10T08:35:00Z' },

  // Conversa 2 - Lead Quente (Maria Souza)
  { id: 'm10', phone: '5571988002002', direction: 'assistant', content: 'Ola! Sou o Joao da ASX Iluminacao. Como posso ajudar?', session_id: 's2', created_at: '2024-12-10T09:15:00Z' },
  { id: 'm11', phone: '5571988002002', direction: 'user', content: 'Oi Joao! Ja sou cliente ASX e quero aumentar meu volume de compras', session_id: 's2', created_at: '2024-12-10T09:16:00Z' },
  { id: 'm12', phone: '5571988002002', direction: 'assistant', content: 'Que bom saber que ja e nosso cliente! Qual seria o novo volume que voce pretende trabalhar?', session_id: 's2', created_at: '2024-12-10T09:16:30Z' },
  { id: 'm13', phone: '5571988002002', direction: 'user', content: 'Quero passar de 150 para 280 mil mensais', session_id: 's2', created_at: '2024-12-10T09:17:00Z' },
  { id: 'm14', phone: '5571988002002', direction: 'assistant', content: 'Excelente crescimento! Pode me passar o CNPJ para eu localizar seu cadastro?', session_id: 's2', created_at: '2024-12-10T09:17:30Z' },
  { id: 'm15', phone: '5571988002002', direction: 'user', content: '23456789000102', session_id: 's2', created_at: '2024-12-10T09:18:00Z' },
  { id: 'm16', phone: '5571988002002', direction: 'assistant', content: 'Encontrei! Eletrica Salvador SA. Vou encaminhar para o Tiago Oliveira, nosso representante, para negociar as novas condicoes de volume!', session_id: 's2', created_at: '2024-12-10T09:19:00Z' },

  // Conversa 3 - Lead Morno (Jose Ferreira)
  { id: 'm17', phone: '5581977003003', direction: 'assistant', content: 'Ola! Sou o Joao, assistente da ASX Iluminacao. Posso ajudar?', session_id: 's3', created_at: '2024-12-11T10:20:00Z' },
  { id: 'm18', phone: '5581977003003', direction: 'user', content: 'Oi, tenho uma loja de materiais eletricos e queria conhecer os produtos ASX', session_id: 's3', created_at: '2024-12-11T10:21:00Z' },
  { id: 'm19', phone: '5581977003003', direction: 'assistant', content: 'Otimo! Qual o volume mensal de compras em iluminacao da sua loja?', session_id: 's3', created_at: '2024-12-11T10:21:30Z' },
  { id: 'm20', phone: '5581977003003', direction: 'user', content: 'Cerca de 45 mil reais', session_id: 's3', created_at: '2024-12-11T10:22:00Z' },
  { id: 'm21', phone: '5581977003003', direction: 'assistant', content: 'Legal! Voce trabalha com qual fornecedor atualmente?', session_id: 's3', created_at: '2024-12-11T10:22:30Z' },
  { id: 'm22', phone: '5581977003003', direction: 'user', content: 'G-Light', session_id: 's3', created_at: '2024-12-11T10:23:00Z' },
  { id: 'm23', phone: '5581977003003', direction: 'assistant', content: 'Entendi. Pode me passar o CNPJ da loja?', session_id: 's3', created_at: '2024-12-11T10:23:30Z' },
  { id: 'm24', phone: '5581977003003', direction: 'user', content: '34567890000103', session_id: 's3', created_at: '2024-12-11T10:24:00Z' },
  { id: 'm25', phone: '5581977003003', direction: 'assistant', content: 'Perfeito! Comercio de Lampadas PE. Vou passar seu contato para a Queila!', session_id: 's3', created_at: '2024-12-11T10:25:00Z' },

  // Conversa 4 - Lead Frio (Fernanda Costa)
  { id: 'm26', phone: '5586944006006', direction: 'assistant', content: 'Ola! Sou o Joao da ASX. Em que posso ajudar?', session_id: 's4', created_at: '2024-12-12T11:30:00Z' },
  { id: 'm27', phone: '5586944006006', direction: 'user', content: 'Oi, tenho uma lojinha pequena e queria ver os precos', session_id: 's4', created_at: '2024-12-12T11:31:00Z' },
  { id: 'm28', phone: '5586944006006', direction: 'assistant', content: 'Claro! Qual o volume medio de compras em iluminacao?', session_id: 's4', created_at: '2024-12-12T11:31:30Z' },
  { id: 'm29', phone: '5586944006006', direction: 'user', content: 'Uns 18 mil por mes mais ou menos', session_id: 's4', created_at: '2024-12-12T11:32:00Z' },
  { id: 'm30', phone: '5586944006006', direction: 'assistant', content: 'Pode me informar o CNPJ?', session_id: 's4', created_at: '2024-12-12T11:32:30Z' },
  { id: 'm31', phone: '5586944006006', direction: 'user', content: '67890123000106', session_id: 's4', created_at: '2024-12-12T11:33:00Z' },
  { id: 'm32', phone: '5586944006006', direction: 'assistant', content: 'Encontrei! Piaui Materiais Eletricos. Vou encaminhar para o Tiago entrar em contato!', session_id: 's4', created_at: '2024-12-12T11:34:00Z' },

  // Conversa 5 - Lead Quente (Roberto Alves - AmazonLED)
  { id: 'm33', phone: '5592955005005', direction: 'assistant', content: 'Ola! Sou o Joao, assistente virtual da ASX Iluminacao. Como posso ajudar?', session_id: 's5', created_at: '2024-12-12T08:00:00Z' },
  { id: 'm34', phone: '5592955005005', direction: 'user', content: 'Bom dia Joao! Sou da AmazonLED, uma das maiores distribuidoras de LED de Manaus. Queremos conhecer a linha ASX', session_id: 's5', created_at: '2024-12-12T08:01:00Z' },
  { id: 'm35', phone: '5592955005005', direction: 'assistant', content: 'Excelente! Manaus e uma praca muito estrategica para nos. Qual o volume mensal de compras?', session_id: 's5', created_at: '2024-12-12T08:01:30Z' },
  { id: 'm36', phone: '5592955005005', direction: 'user', content: 'Trabalhamos com cerca de 320 mil mensais em LED', session_id: 's5', created_at: '2024-12-12T08:02:00Z' },
  { id: 'm37', phone: '5592955005005', direction: 'assistant', content: 'Volume expressivo! Qual fornecedor voces trabalham atualmente?', session_id: 's5', created_at: '2024-12-12T08:02:30Z' },
  { id: 'm38', phone: '5592955005005', direction: 'user', content: 'Atualmente a Intral e nosso principal fornecedor', session_id: 's5', created_at: '2024-12-12T08:03:00Z' },
  { id: 'm39', phone: '5592955005005', direction: 'assistant', content: 'Otimo! CNPJ por favor?', session_id: 's5', created_at: '2024-12-12T08:03:30Z' },
  { id: 'm40', phone: '5592955005005', direction: 'user', content: '56789012000105', session_id: 's5', created_at: '2024-12-12T08:04:00Z' },
  { id: 'm41', phone: '5592955005005', direction: 'assistant', content: 'Amazonas LED Comercio! Cliente em potencial muito importante. Vou passar para a Queila com prioridade!', session_id: 's5', created_at: '2024-12-12T08:05:00Z' }
]

// Events
export const mockEvents: Event[] = [
  { id: 'ev1', type: 'lead.qualified', payload: { lead_id: 'l1', class: 'quente', score: 95 }, created_at: '2024-12-10T09:00:00Z' },
  { id: 'ev2', type: 'lead.assigned', payload: { lead_id: 'l1', agent_id: 2 }, created_at: '2024-12-10T09:05:00Z' },
  { id: 'ev3', type: 'lead.qualified', payload: { lead_id: 'l2', class: 'quente', score: 92 }, created_at: '2024-12-10T10:00:00Z' },
  { id: 'ev4', type: 'lead.assigned', payload: { lead_id: 'l2', agent_id: 3 }, created_at: '2024-12-10T10:05:00Z' },
  { id: 'ev5', type: 'lead.qualified', payload: { lead_id: 'l3', class: 'morno', score: 72 }, created_at: '2024-12-11T11:00:00Z' },
  { id: 'ev6', type: 'lead.assigned', payload: { lead_id: 'l3', agent_id: 2 }, created_at: '2024-12-11T11:05:00Z' },
  { id: 'ev7', type: 'lead.qualified', payload: { lead_id: 'l5', class: 'quente', score: 90 }, created_at: '2024-12-12T09:00:00Z' },
  { id: 'ev8', type: 'lead.assigned', payload: { lead_id: 'l5', agent_id: 2 }, created_at: '2024-12-12T09:05:00Z' },
  { id: 'ev9', type: 'lead.qualified', payload: { lead_id: 'l6', class: 'frio', score: 45 }, created_at: '2024-12-12T12:00:00Z' },
  { id: 'ev10', type: 'lead.assigned', payload: { lead_id: 'l6', agent_id: 3 }, created_at: '2024-12-12T12:05:00Z' },
  { id: 'ev11', type: 'lead.qualified', payload: { lead_id: 'l12', class: 'quente', score: 88 }, created_at: '2024-12-15T11:00:00Z' },
  { id: 'ev12', type: 'lead.qualified', payload: { lead_id: 'l16', class: 'quente', score: 94 }, created_at: '2024-12-17T12:30:00Z' },
  { id: 'ev13', type: 'lead.assigned', payload: { lead_id: 'l16', agent_id: 2 }, created_at: '2024-12-17T12:35:00Z' },
  { id: 'ev14', type: 'lead.qualified', payload: { lead_id: 'l18', class: 'frio', score: 35 }, created_at: '2024-12-18T08:15:00Z' },
  { id: 'ev15', type: 'lead.qualified', payload: { lead_id: 'l19', class: 'frio', score: 40 }, created_at: '2024-12-18T10:30:00Z' },
  { id: 'ev16', type: 'lead.qualified', payload: { lead_id: 'l20', class: 'frio', score: 44 }, created_at: '2024-12-18T13:45:00Z' }
]

// Flag to enable/disable mock data
export const USE_MOCK_DATA = true
