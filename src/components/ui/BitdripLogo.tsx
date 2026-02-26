import { cn } from '@/lib/utils'

interface BitdripLogoProps {
  className?: string
  showText?: boolean
}

export function BitdripLogo({ className = '', showText = true }: BitdripLogoProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {/* FIX: unique gradient id to prevent SVG conflicts when multiple instances render */}
      <svg width="36" height="36" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2L36 12V28L20 38L4 28V12L20 2Z" fill="url(#bitdrip-logo-grad)" />
        <defs>
          <linearGradient id="bitdrip-logo-grad" x1="4" y1="20" x2="36" y2="20" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5BBFF0" />
            <stop offset="1" stopColor="#2B5FD9" />
          </linearGradient>
        </defs>
      </svg>
      {showText && (
        <span className="font-syne text-2xl font-bold leading-none">Bitdrip</span>
      )}
    </div>
  )
}