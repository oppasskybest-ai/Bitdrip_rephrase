'use client'

import { useEffect, useState } from 'react'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Card } from '@/components/ui/Card'
import { useTransactionStore } from '@/store/useTransactionStore'
import { formatDate, formatUSD, formatBTC } from '@/lib/utils'
import { Tag } from '@/components/ui/Tag'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'

const ITEMS_PER_PAGE = 10

export default function HistoryPage() {
  const { transactions, fetchTransactions, isLoading } = useTransactionStore()
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  const totalPages = Math.ceil(transactions.length / ITEMS_PER_PAGE)
  const paginated = transactions.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  if (isLoading) {
    return (
      <PageWrapper>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 w-32 rounded-xl" />
          <div className="h-96 bg-gray-200 rounded-2xl" />
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <h1 className="font-syne text-3xl font-bold mb-2">History</h1>
      <p className="text-gray-600 mb-8">View your DCA transaction history</p>

      <Card>
        {transactions.length === 0 ? (
          <EmptyState icon="📜" title="No Transactions Yet" description="Your transactions will appear here" />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 text-left">
                    <th className="pb-4 font-semibold text-gray-500 text-sm">Date</th>
                    <th className="pb-4 font-semibold text-gray-500 text-sm">Type</th>
                    <th className="pb-4 font-semibold text-gray-500 text-sm">Amount</th>
                    <th className="pb-4 font-semibold text-gray-500 text-sm">Status</th>
                    <th className="pb-4 font-semibold text-gray-500 text-sm">Tx Hash</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map(tx => (
                    <tr key={tx.id} className="border-b border-gray-50 last:border-0">
                      <td className="py-4 text-sm">{formatDate(tx.timestamp)}</td>
                      <td className="py-4 text-sm font-medium">{tx.type}</td>
                      <td className="py-4 text-sm">
                        {tx.currency === 'BTC' ? formatBTC(tx.amount) : formatUSD(tx.amount)}
                      </td>
                      <td className="py-4">
                        <Tag variant={
                          tx.status === 'confirmed' ? 'success' :
                          tx.status === 'pending' ? 'warning' : 'error'
                        }>
                          {tx.status}
                        </Tag>
                      </td>
                      <td className="py-4 font-mono text-xs text-gray-500">
                        {tx.txHash
                          ? `${tx.txHash.slice(0, 8)}…${tx.txHash.slice(-6)}`
                          : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-3 mt-6 pt-4 border-t border-gray-100">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Previous
                </Button>
                <span className="text-sm text-gray-600">
                  Page {page} of {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </Card>
    </PageWrapper>
  )
}