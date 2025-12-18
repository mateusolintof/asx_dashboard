import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'hot' | 'warm' | 'cold' | 'success' | 'warning' | 'info'
  size?: 'sm' | 'md'
  className?: string
}

export function Badge({ children, variant = 'default', size = 'sm', className }: BadgeProps) {
  const variants = {
    default: 'bg-asx-border text-asx-text-muted',
    hot: 'bg-status-hot/20 text-status-hot',
    warm: 'bg-status-warm/20 text-status-warm',
    cold: 'bg-status-cold/20 text-status-cold',
    success: 'bg-status-qualified/20 text-status-qualified',
    warning: 'bg-status-pending/20 text-status-pending',
    info: 'bg-asx-accent/20 text-asx-accent',
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center font-medium rounded-full',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  )
}
