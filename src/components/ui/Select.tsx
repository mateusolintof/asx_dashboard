import { cn } from '@/lib/utils'
import { ChevronDown } from 'lucide-react'
import type { SelectHTMLAttributes } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  options: { value: string; label: string }[]
  placeholder?: string
}

export function Select({ label, options, placeholder, className, ...props }: SelectProps) {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="text-sm font-medium text-asx-text-muted">{label}</label>
      )}
      <div className="relative">
        <select
          className={cn(
            'w-full h-10 px-3 pr-10 rounded-lg appearance-none',
            'bg-asx-card border border-asx-border',
            'text-sm text-asx-text',
            'focus:outline-none focus:ring-2 focus:ring-asx-red/50 focus:border-asx-red',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="">{placeholder}</option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-asx-text-muted pointer-events-none" />
      </div>
    </div>
  )
}
