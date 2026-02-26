import {
  LayoutDashboard,
  CalendarRange,
  ArrowDownToLine,
  ArrowUpFromLine,
  History,
} from 'lucide-react'

export const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'DCA Plan', href: '/dashboard/dca-plan', icon: CalendarRange },
  { label: 'Deposit', href: '/dashboard/deposit', icon: ArrowDownToLine },
  { label: 'Withdrawal', href: '/dashboard/withdrawal', icon: ArrowUpFromLine },
  { label: 'History', href: '/dashboard/history', icon: History },
]