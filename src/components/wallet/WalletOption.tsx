'use client'

import { ChevronRight } from 'lucide-react'

interface WalletOptionProps {
  name: string
  description: string
  icon: 'argent' | 'braavos'
  onClick: () => void
  disabled?: boolean
}

export function WalletOption({ name, description, icon, onClick, disabled }: WalletOptionProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="w-full flex items-center justify-between p-4 rounded-xl bg-white/80 hover:bg-white border border-gray-200 hover:border-brand-start transition-all hover:shadow-md group disabled:opacity-50 disabled:cursor-not-allowed"
    >
      <div className="flex items-center gap-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg font-bold flex-shrink-0
          ${icon === 'argent' ? 'bg-orange-50 text-orange-600 border border-orange-100' : 'bg-blue-600 text-white'}`}
        >
          {icon === 'argent' ? 'A' : 'B'}
        </div>
        <div className="text-left">
          <p className="font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-500">{description}</p>
        </div>
      </div>
      <ChevronRight className="text-gray-300 group-hover:text-brand-start transition flex-shrink-0" size={20} />
    </button>
  )
}