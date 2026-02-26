'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, LogOut, User } from 'lucide-react'
import { navItems } from '@/lib/constants'
import { useWalletStore } from '@/store/useWalletStore'
import { BitdripLogo } from '@/components/ui/BitdripLogo'
import { formatAddress } from '@/lib/utils'
import toast from 'react-hot-toast'

// Defined OUTSIDE Sidebar to prevent remounting on every render
function DesktopSidebarContent({
  address,
  pathname,
  onDisconnect,
}: {
  address: string | null
  pathname: string
  onDisconnect: () => void
}) {
  return (
    // FIX: hidden lg:flex ensures sidebar hides on mobile correctly
    <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-full w-[260px] bg-navy text-white z-30">
      <div className="p-6 border-b border-white/10">
        <BitdripLogo showText={true} />
      </div>

      <div className="px-4 py-4 border-b border-white/10">
        <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-2">
          <User size={14} className="flex-shrink-0" />
          <span className="text-sm font-mono truncate">
            {address ? formatAddress(address) : 'Not connected'}
          </span>
        </div>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href || (
            item.href !== '/dashboard' && pathname.startsWith(item.href)
          )
          const Icon = item.icon
          return (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-6 py-3 transition-all ${
                  isActive
                    ? 'bg-navy-active text-white font-semibold border-r-2 border-brand-end'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            </motion.div>
          )
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={onDisconnect}
          className="flex items-center gap-3 px-4 py-2 w-full rounded-lg hover:bg-red-500/20 text-red-300 hover:text-red-200 transition-all"
        >
          <LogOut size={18} />
          <span className="text-sm font-medium">Disconnect</span>
        </button>
      </div>
    </aside>
  )
}

export function Sidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { address, disconnect } = useWalletStore()

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const handleDisconnect = () => {
    disconnect()
    document.cookie = 'wallet_connected=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    toast.success('Disconnected successfully')
    router.push('/')
  }

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-navy text-white z-30 px-4 py-3 flex items-center justify-between shadow-lg">
        <BitdripLogo showText={true} />
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-1 rounded-lg hover:bg-white/10 transition"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Desktop sidebar — defined outside to prevent remount */}
      <DesktopSidebarContent
        address={address}
        pathname={pathname}
        onDisconnect={handleDisconnect}
      />

      {/* Mobile slide-in menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed left-0 top-0 h-full w-72 bg-navy text-white flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 border-b border-white/10">
                <BitdripLogo showText={true} />
              </div>

              <div className="px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-3 py-2">
                  <User size={14} />
                  <span className="text-sm font-mono truncate">
                    {address ? formatAddress(address) : 'Not connected'}
                  </span>
                </div>
              </div>

              <nav className="flex-1 py-4">
                {navItems.map(item => {
                  const Icon = item.icon
                  const isActive = pathname === item.href || (
                    item.href !== '/dashboard' && pathname.startsWith(item.href)
                  )
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center gap-3 px-6 py-3 transition-all ${
                        isActive
                          ? 'bg-navy-active text-white font-semibold'
                          : 'text-white/70 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Icon size={20} />
                      {item.label}
                    </Link>
                  )
                })}
              </nav>

              <div className="p-4 border-t border-white/10">
                <button
                  onClick={handleDisconnect}
                  className="flex items-center gap-3 px-4 py-2 w-full rounded-lg hover:bg-red-500/20 text-red-300 hover:text-red-200 transition"
                >
                  <LogOut size={18} />
                  <span className="text-sm font-medium">Disconnect</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}