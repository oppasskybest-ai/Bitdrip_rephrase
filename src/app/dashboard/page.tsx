'use client'

import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { BtcTotalCard } from '@/components/dashboard/BtcTotalCard'
import { ActivePlanCard } from '@/components/dashboard/ActivePlanCard'
import { RecentTransactions } from '@/components/dashboard/RecentTransactions'
import { useTransactionStore } from '@/store/useTransactionStore'

// Dynamic import to avoid SSR issues with recharts
const AccumulationChart = dynamic(
  () => import('@/components/dashboard/AccumulationChart'),
  { ssr: false, loading: () => (
    <div className="h-64 bg-gray-100 rounded-2xl animate-pulse" />
  )}
)

export default function DashboardPage() {
  const fetchTransactions = useTransactionStore(s => s.fetchTransactions)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTransactions().finally(() => setLoading(false))
  }, [fetchTransactions])

  if (loading) {
    return (
      <PageWrapper>
        <div className="space-y-6 animate-pulse">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-36 bg-gray-200 rounded-2xl" />
            <div className="h-36 bg-gray-200 rounded-2xl" />
          </div>
          <div className="h-72 bg-gray-200 rounded-2xl" />
          <div className="h-48 bg-gray-200 rounded-2xl" />
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <h1 className="font-syne text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <BtcTotalCard />
          <ActivePlanCard />
        </div>
        <AccumulationChart />
        <RecentTransactions />
      </div>
    </PageWrapper>
  )
}