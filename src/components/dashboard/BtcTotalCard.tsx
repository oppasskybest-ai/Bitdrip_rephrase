'use client'

import { Card } from '@/components/ui/Card'
import { Bitcoin } from 'lucide-react'
import { useTransactionStore } from '@/store/useTransactionStore'
import { formatUSD } from '@/lib/utils'

const MOCK_BTC_PRICE = 65000 // Replace with real price feed

export function BtcTotalCard() {
  const transactions = useTransactionStore(s => s.transactions)

  // Compute directly — no useState/useEffect needed (Zustand triggers re-render)
  const totalBtc = transactions
    .filter(tx => tx.currency === 'BTC' && tx.status === 'confirmed')
    .reduce((acc, tx) => acc + tx.amount, 0)

  const totalUsd = totalBtc * MOCK_BTC_PRICE

  return (
    <Card className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm text-gray-500 mb-2 font-medium">Total BTC Accumulated</p>
        <p className="font-syne text-3xl font-bold text-gray-900">
          {totalBtc.toFixed(6)}{' '}
          <span className="text-lg font-semibold text-gray-400">BTC</span>
        </p>
        <p className="text-sm text-gray-500 mt-1">≈ {formatUSD(totalUsd)}</p>
      </div>
      <div className="w-16 h-16 rounded-full bg-btc/10 flex items-center justify-center flex-shrink-0">
        <Bitcoin className="w-9 h-9 text-btc" />
      </div>
    </Card>
  )
}