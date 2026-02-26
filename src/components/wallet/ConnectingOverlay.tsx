'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Loader2 } from 'lucide-react'

export function ConnectingOverlay({ isConnecting }: { isConnecting: boolean }) {
  return (
    <AnimatePresence>
      {isConnecting && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            className="bg-white/95 rounded-2xl p-10 flex flex-col items-center gap-4 shadow-2xl"
          >
            <Loader2 className="w-12 h-12 text-navy animate-spin" />
            <p className="font-syne text-lg font-bold text-navy">Connecting to wallet...</p>
            <p className="text-sm text-gray-500">Please approve in your wallet extension</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}