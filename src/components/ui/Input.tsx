import { cn } from '@/lib/utils'
import type { InputHTMLAttributes } from 'react'
import type { LucideIcon } from 'lucide-react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  icon?: LucideIcon
  error?: string
}

export function Input({ label, icon: Icon, error, className, ...props }: InputProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-sm font-medium text-asx-text-muted">{label}</label>
      )}
      <div className="relative">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-asx-text-subtle" />
        )}
        <input
          className={cn(
            'w-full h-10 px-3 rounded-lg',
            'bg-asx-card border border-asx-border',
            'text-sm text-asx-text placeholder:text-asx-text-subtle',
            'focus:outline-none focus:ring-2 focus:ring-asx-red/50 focus:border-asx-red',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            Icon && 'pl-10',
            error && 'border-status-hot focus:ring-status-hot/50 focus:border-status-hot',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="text-xs text-status-hot">{error}</p>
      )}
    </div>
  )
}
