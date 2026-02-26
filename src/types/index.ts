export type DCAFrequency = 'Daily' | 'Weekly' | 'Monthly'

export interface NavItem {
  label: string
  href: string
  icon: React.ComponentType<{ size?: number; className?: string }>
}