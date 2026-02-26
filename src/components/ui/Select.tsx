import { forwardRef, SelectHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        'w-full rounded-xl border border-blue-100 bg-surface/80 px-4 py-3 text-gray-900',
        'focus:border-brand-start focus:outline-none focus:ring-2 focus:ring-brand-start/20',
        'disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
        'transition-all duration-150',
        className
      )}
      {...props}
    >
      {children}
    </select>
  )
)
Select.displayName = 'Select'

export { Select }