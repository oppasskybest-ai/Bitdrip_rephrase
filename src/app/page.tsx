'use client'

import { motion, type Variants } from 'framer-motion'
import Link from 'next/link'
import { BitdripLogo } from '@/components/ui/BitdripLogo'
import { Button } from '@/components/ui/Button'
import { WaveBg } from '@/components/layout/WaveBg'

export default function LandingPage() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <WaveBg />
      <motion.div
        className="relative z-10 text-center px-4 max-w-3xl"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="flex justify-center">
          <BitdripLogo showText={true} />
        </motion.div>
        <motion.h1
          variants={itemVariants}
          className="font-syne text-5xl md:text-6xl font-bold text-gray-900 mt-8"
        >
          Automate Bitcoin Accumulation
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-xl text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed"
        >
          Easily set up dollar-cost averaging (DCA) on Starknet to steadily accumulate Bitcoin over time.
        </motion.p>
        <motion.div variants={itemVariants} className="mt-10">
          <Link href="/connect">
            <Button size="lg" className="px-12 py-4 text-lg shadow-xl">
              Connect Wallet
            </Button>
          </Link>
        </motion.div>
        <motion.p variants={itemVariants} className="mt-6 text-sm text-gray-500">
          Supports Argent X and Braavos Wallets
        </motion.p>
      </motion.div>
    </main>
  )
}
