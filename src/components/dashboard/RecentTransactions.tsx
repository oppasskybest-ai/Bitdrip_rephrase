'use client'

import { Card } from '@/components/ui/Card'
import { useTransactionStore } from '@/store/useTransactionStore'
import { formatDate, formatUSD, formatBTC } from '@/lib/utils'
import { Tag } from '@/components/ui/Tag'
import { EmptyState } from '@/components/ui/EmptyState'

export function RecentTransactions() {
  const transactions = useTransactionStore(state => state.transactions)
  const recent = transactions.slice(0, 5)

  return (
    <Card>
      <h3 className="font-syne text-xl font-bold mb-5">Recent Transactions</h3>
      {recent.length === 0 ? (
        <EmptyState icon="💸" title="No Transactions Yet" />
      ) : (
        <div className="space-y-1">
          {recent.map(tx => (
            <div
              key={tx.id}
              className="flex justify-between items-center py-3 border-b border-gray-50 last:border-0"
            >
              <div>
                <p className="font-semibold text-gray-900">{tx.type}</p>
                <p className="text-xs text-gray-400 mt-0.5">{formatDate(tx.timestamp)}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-gray-900">
                  {tx.currency === 'BTC' ? formatBTC(tx.amount) : formatUSD(tx.amount)}
                </p>
                <div className="flex justify-end mt-1">
                  <Tag variant={
                    tx.status === 'confirmed' ? 'success' :
                    tx.status === 'pending' ? 'warning' : 'error'
                  }>
                    {tx.status}
                  </Tag>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}