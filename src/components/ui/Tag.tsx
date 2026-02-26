import { forwardRef, HTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const tagVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
  {
    variants: {
      variant: {
        success: 'bg-green-100 text-green-700',
        error: 'bg-red-100 text-red-600',
        warning: 'bg-yellow-100 text-yellow-700',
        inactive: 'bg-gray-100 text-gray-500',
      },
    },
    defaultVariants: { variant: 'inactive' },
  }
)

export interface TagProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {}

const Tag = forwardRef<HTMLSpanElement, TagProps>(
  ({ className, variant, ...props }, ref) => (
    <span ref={ref} className={cn(tagVariants({ variant }), className)} {...props} />
  )
)
Tag.displayName = 'Tag'

export { Tag }