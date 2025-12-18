import { RefreshCw, Bell } from 'lucide-react'
import { useStore } from '@/stores/useStore'
import { cn } from '@/lib/utils'

interface HeaderProps {
  title: string
  subtitle?: string
}

export function Header({ title, subtitle }: HeaderProps) {
  const { fetchDashboardData, isLoading } = useStore()

  return (
    <header className="h-16 bg-asx-card border-b border-asx-border flex items-center justify-between px-6">
      <div>
        <h1 className="text-xl font-semibold text-asx-text">{title}</h1>
        {subtitle && (
          <p className="text-sm text-asx-text-muted">{subtitle}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        {/* Refresh Button */}
        <button
          onClick={() => fetchDashboardData()}
          disabled={isLoading}
          className={cn(
            'p-2 rounded-lg transition-colors',
            'text-asx-text-muted hover:text-asx-text hover:bg-asx-card-hover',
            'disabled:opacity-50 disabled:cursor-not-allowed'
          )}
          title="Atualizar dados"
        >
          <RefreshCw className={cn('w-5 h-5', isLoading && 'animate-spin')} />
        </button>

        {/* Notifications */}
        <button
          className={cn(
            'p-2 rounded-lg transition-colors relative',
            'text-asx-text-muted hover:text-asx-text hover:bg-asx-card-hover'
          )}
          title="Notificacoes"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-asx-red rounded-full" />
        </button>

        {/* User Avatar */}
        <div className="w-9 h-9 rounded-full bg-asx-red flex items-center justify-center">
          <span className="text-sm font-semibold text-white">A</span>
        </div>
      </div>
    </header>
  )
}
