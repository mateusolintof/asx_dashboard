import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Dashboard } from '@/pages/Dashboard'
import { Leads } from '@/pages/Leads'
import { Vendedores } from '@/pages/Vendedores'
import { Clientes } from '@/pages/Clientes'
import { Relatorios } from '@/pages/Relatorios'
import { AnaliseIA } from '@/pages/AnaliseIA'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/vendedores" element={<Vendedores />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/relatorios" element={<Relatorios />} />
          <Route path="/admin/analise-ia" element={<AnaliseIA />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
