import { forwardRef, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-2xl bg-white/75 backdrop-blur-sm border border-blue-100/70 p-7 shadow-lg',
        className
      )}
      {...props}
    />
  )
)
Card.displayName = 'Card'

export { Card }