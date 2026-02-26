'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useStarknetWallet } from '@/lib/starknet/hooks'
import { BitdripLogo } from '@/components/ui/BitdripLogo'
import { WalletOption } from '@/components/wallet/WalletOption'
import { ConnectingOverlay } from '@/components/wallet/ConnectingOverlay'
import { WaveBg } from '@/components/layout/WaveBg'
import toast from 'react-hot-toast'

export default function ConnectPage() {
  const router = useRouter()
  const { connect, connectors } = useStarknetWallet()
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = async (connectorId: string) => {
    if (isConnecting) return
    setIsConnecting(true)
    try {
      const connector = connectors.find(c => c.id === connectorId)
      if (!connector) throw new Error('Wallet extension not found. Please install it first.')
      await connect({ connector })
      setTimeout(() => router.push('/dashboard'), 1000)
    } catch (error: any) {
      toast.error(error?.message || 'Failed to connect wallet')
      setIsConnecting(false)
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center">
      <WaveBg />
      <ConnectingOverlay isConnecting={isConnecting} />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-md px-4"
      >
        <div className="flex justify-center mb-8">
          <BitdripLogo showText={true} />
        </div>

        <div className="backdrop-blur-md bg-white/70 rounded-3xl shadow-xl p-8 border border-white/50">
          <h2 className="font-syne text-2xl font-bold text-gray-900 mb-2">Connect Wallet</h2>
          <p className="text-gray-600 mb-6">Choose a Starknet wallet to continue</p>

          <div className="space-y-4">
            <WalletOption
              name="Argent X"
              description="Smart Starknet wallet"
              icon="argent"
              onClick={() => handleConnect('argentX')}
              disabled={isConnecting}
            />
            <WalletOption
              name="Braavos"
              description="Secure Starknet wallet"
              icon="braavos"
              onClick={() => handleConnect('braavos')}
              disabled={isConnecting}
            />
          </div>

          <p className="text-xs text-gray-500 mt-6 flex items-center justify-center gap-1">
            🔒 We never store your private key
          </p>
        </div>

        <Link href="/" className="block text-center mt-6 text-gray-600 hover:text-gray-900 transition">
          ← Back
        </Link>
      </motion.div>
    </main>
  )
}