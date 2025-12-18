import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Building2,
  FileBarChart,
  Bot,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useState } from 'react'

const navItems = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Leads', path: '/leads', icon: Users },
  { label: 'Vendedores', path: '/vendedores', icon: UserCheck },
  { label: 'Clientes', path: '/clientes', icon: Building2 },
  { label: 'Relatorios', path: '/relatorios', icon: FileBarChart },
]

const adminItems = [
  { label: 'Analise IA', path: '/admin/analise-ia', icon: Bot },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-asx-card border-r border-asx-border z-50',
        'flex flex-col transition-all duration-300',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="h-16 flex items-center justify-center border-b border-asx-border px-4">
        {collapsed ? (
          <img
            src="https://asx.com.br/wp-content/uploads/2022/06/Sem-Titulo-1-3.png"
            alt="ASX"
            className="h-8 w-auto"
          />
        ) : (
          <img
            src="https://asx.com.br/wp-content/uploads/2022/06/Sem-Titulo-1-3.png"
            alt="ASX"
            className="h-10 w-auto"
          />
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <ul className="space-y-1 px-2">
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                    'hover:bg-asx-card-hover',
                    isActive
                      ? 'bg-asx-red/10 text-asx-red'
                      : 'text-asx-text-muted hover:text-asx-text'
                  )
                }
              >
                <item.icon className="w-5 h-5 shrink-0" />
                {!collapsed && (
                  <span className="font-medium text-sm">{item.label}</span>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Admin Section */}
        <div className="mt-6 pt-6 border-t border-asx-border">
          {!collapsed && (
            <p className="px-5 mb-2 text-xs font-semibold text-asx-text-subtle uppercase tracking-wider">
              Admin
            </p>
          )}
          <ul className="space-y-1 px-2">
            {adminItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors',
                      'hover:bg-asx-card-hover',
                      isActive
                        ? 'bg-asx-red/10 text-asx-red'
                        : 'text-asx-text-muted hover:text-asx-text'
                    )
                  }
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {!collapsed && (
                    <span className="font-medium text-sm">{item.label}</span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Collapse Button */}
      <div className="p-2 border-t border-asx-border">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg',
            'text-asx-text-muted hover:text-asx-text hover:bg-asx-card-hover',
            'transition-colors'
          )}
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm">Recolher</span>
            </>
          )}
        </button>
      </div>
    </aside>
  )
}
