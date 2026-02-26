'use client'

import { useState } from 'react'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Card } from '@/components/ui/Card'
import { QRCodeSVG } from 'qrcode.react'
import { useWalletStore } from '@/store/useWalletStore'
import { Button } from '@/components/ui/Button'
import { Copy, Check, AlertTriangle } from 'lucide-react'
import toast from 'react-hot-toast'

export default function DepositPage() {
  const address = useWalletStore(state => state.address)
  const [copied, setCopied] = useState(false)

  const copyAddress = async () => {
    if (!address) return
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      toast.success('Address copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error('Failed to copy address')
    }
  }

  if (!address) {
    return (
      <PageWrapper>
        <div className="max-w-2xl">
          <h1 className="font-syne text-3xl font-bold mb-2">Deposit</h1>
          <Card className="text-center py-12">
            <p className="text-gray-500">Please connect your wallet first.</p>
          </Card>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl">
        <h1 className="font-syne text-3xl font-bold mb-2">Deposit</h1>
        <p className="text-gray-600 mb-8">Send funds to your Bitdrip deposit address</p>

        <Card className="text-center">
          <div className="flex justify-center mb-6">
            <div className="p-5 bg-white rounded-2xl shadow-inner border border-gray-100">
              <QRCodeSVG value={address} size={180} level="H" includeMargin />
            </div>
          </div>

          <div className="bg-navy/5 rounded-xl p-4 mb-5 font-mono text-sm break-all text-gray-700 border border-navy/10">
            {address}
          </div>

          <Button
            onClick={copyAddress}
            className="w-full gap-2"
            variant={copied ? 'outline' : 'primary'}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Copied!' : 'Copy Address'}
          </Button>

          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-center gap-2 text-sm text-amber-600 bg-amber-50 rounded-lg p-3">
              <AlertTriangle size={16} />
              <span>Only send USD (USDC) to this address</span>
            </div>
            <p className="text-sm font-semibold text-navy">Starknet Mainnet</p>
          </div>
        </Card>
      </div>
    </PageWrapper>
  )
}