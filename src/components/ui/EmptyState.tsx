import { ReactNode } from 'react'

interface EmptyStateProps {
  icon?: ReactNode | string
  title: string
  description?: string
  children?: ReactNode
}

export function EmptyState({ icon, title, description, children }: EmptyStateProps) {
  return (
    <div className="text-center py-14">
      {icon && (
        <div className="flex justify-center mb-5">
          {typeof icon === 'string' ? (
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100">
              <span className="text-4xl">{icon}</span>
            </div>
          ) : icon}
        </div>
      )}
      <h3 className="font-syne text-xl font-bold text-gray-900 mb-2">{title}</h3>
      {description && <p className="text-gray-500 mb-8 max-w-sm mx-auto">{description}</p>}
      {children}
    </div>
  )
}