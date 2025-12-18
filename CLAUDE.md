# Dashboard CRM ASX

Dashboard de gestao de leads e performance comercial para a ASX Iluminacao.

## Stack Tecnologica

- **React 19.2** com Vite 7.3.0
- **TypeScript 5.9.3** com strict mode
- **TailwindCSS 4.4.16** com design tokens customizados
- **Zustand 5.0.9** para gerenciamento de estado
- **Recharts** para graficos e visualizacoes
- **Framer Motion 12.23** para animacoes
- **Supabase** como backend (database + auth)
- **React Router DOM** para navegacao

## Estrutura do Projeto

```
dashboard/
├── src/
│   ├── components/
│   │   ├── ui/           # Componentes base (Card, Input, Select, Button, Badge, Modal)
│   │   ├── layout/       # Layout da aplicacao (Sidebar, Header, Layout)
│   │   ├── cards/        # Cards especializados (KPICard, ClassificationCard, LeadCard, ActivityCard)
│   │   ├── charts/       # Componentes de graficos (FunnelChart, AreaChart, BarChart, PieChart)
│   │   └── leads/        # Componentes de leads (LeadDetailModal)
│   ├── pages/
│   │   ├── Dashboard.tsx     # Pagina principal com KPIs e visao geral
│   │   ├── Leads.tsx         # Listagem e gestao de leads
│   │   ├── Vendedores.tsx    # Performance e ranking de vendedores
│   │   ├── Clientes.tsx      # Base de leads qualificados
│   │   ├── Relatorios.tsx    # Relatorios e analises temporais
│   │   └── AnaliseIA.tsx     # Analise de conversas da IA (admin)
│   ├── stores/
│   │   └── useStore.ts       # Store Zustand com estado global
│   ├── lib/
│   │   ├── supabase.ts       # Cliente Supabase e helpers
│   │   └── utils.ts          # Funcoes utilitarias
│   ├── types/
│   │   └── index.ts          # Interfaces TypeScript
│   ├── App.tsx               # Componente raiz com rotas
│   ├── main.tsx              # Entry point
│   └── index.css             # Estilos globais e design tokens
├── vite.config.ts
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── package.json
```

## Design System ASX

### Cores
- **Primaria (Red):** #FF1B1B
- **Background:** #0A0A0A
- **Card:** #141414
- **Border:** #262626
- **Text:** #FFFFFF
- **Text Muted:** #A1A1AA
- **Status Hot:** #EF4444
- **Status Warm:** #F97316
- **Status Cold:** #3B82F6

### Tipografia
- **Font Family:** Poppins (Google Fonts)

## Modulos e Funcionalidades

### Dashboard (/)
- KPIs principais: Total leads, Qualificados, Taxa de conversao, Receita projetada
- Cards de classificacao (Quente/Morno/Frio) com navegacao
- Grafico de funil de conversao
- Grafico de tendencia temporal
- Timeline de atividades recentes

### Leads (/leads)
- Visualizacao em cards ou tabela
- Filtros: busca, classificacao, regiao, vendedor, cliente ASX
- Export CSV
- Modal de detalhes com historico de conversa

### Vendedores (/vendedores)
- KPIs de equipe
- Ranking visual de performance
- Graficos de leads e volume por vendedor
- Cards individuais por vendedor

### Clientes (/clientes)
- Base de leads qualificados (quentes + mornos)
- Distribuicao por regiao (estados N/NE)
- Segmentacao por perfil (cliente ASX vs novo)

### Relatorios (/relatorios)
- Seletor de periodo (7/30/90 dias)
- Graficos de evolucao temporal
- Funil de conversao
- Distribuicao por classificacao e regiao
- Tabela de performance por vendedor
- Export de relatorio JSON

### Analise IA (/admin/analise-ia)
- Metricas da IA SDR
- Lista de conversas
- Visualizador de historico de mensagens
- Indicadores de eficiencia

## Supabase - Tabelas Utilizadas

- `contacts` - Contatos capturados
- `companies` - Dados de empresas (CNPJ, razao social)
- `leads` - Leads qualificados com score e classificacao
- `agents` - Vendedores/representantes
- `assignments` - Atribuicoes lead-vendedor
- `ia_messages` - Historico de conversas com IA
- `events` - Log de eventos do sistema

## Comandos

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## Variaveis de Ambiente

O projeto usa as credenciais do Supabase diretamente no codigo (anon key).
Para producao, considere usar variaveis de ambiente:

```env
VITE_SUPABASE_URL=https://hxcfvyhjyibdexazrhox.supabase.co
VITE_SUPABASE_ANON_KEY=...
```

## Deploy

Configurado para deploy na Vercel:
1. Conectar repositorio
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

## Notas de Desenvolvimento

- Sem autenticacao implementada (a ser adicionada futuramente)
- Receita projetada baseada no volume informado pelo lead (sem integracao com vendas reais)
- Regioes qualificadas: Estados do Norte e Nordeste do Brasil
- A rota `/admin/analise-ia` sera protegida em versao futura
