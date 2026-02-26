import { forwardRef, InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        'w-full rounded-xl border border-blue-100 bg-surface/80 px-4 py-3 text-gray-900 placeholder-gray-400',
        'focus:border-brand-start focus:outline-none focus:ring-2 focus:ring-brand-start/20',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        'transition-all duration-150',
        className
      )}
      {...props}
    />
  )
)
Input.displayName = 'Input'

export { Input }