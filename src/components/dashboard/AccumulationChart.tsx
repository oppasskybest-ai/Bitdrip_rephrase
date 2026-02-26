'use client'

import { useMemo } from 'react'
import { Card } from '@/components/ui/Card'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useTransactionStore } from '@/store/useTransactionStore'

// This component is imported with dynamic({ ssr: false }) in dashboard/page.tsx
// so recharts browser APIs are safe to use here
export default function AccumulationChart() {
  const transactions = useTransactionStore(s => s.transactions)

  const chartData = useMemo(() => {
    const btcTxs = transactions.filter(
      tx => tx.currency === 'BTC' && tx.status === 'confirmed'
    )
    const sorted = [...btcTxs].sort((a, b) => a.timestamp - b.timestamp)
    let cumulative = 0
    return sorted.map(tx => {
      cumulative += tx.amount
      return {
        date: new Date(tx.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        btc: parseFloat(cumulative.toFixed(8)),
      }
    })
  }, [transactions])

  if (chartData.length === 0) {
    return (
      <Card>
        <h3 className="font-syne text-xl font-bold mb-4">Accumulation Progress</h3>
        <div className="h-56 flex flex-col items-center justify-center text-gray-400 gap-2">
          <span className="text-4xl">📈</span>
          <p>No data yet — start your DCA plan to see progress</p>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <h3 className="font-syne text-xl font-bold mb-6">Accumulation Progress</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2D3A5C" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#2D3A5C" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} tickLine={false} axisLine={false} width={60} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.12)' }}
              labelStyle={{ fontWeight: 600 }}
            />
            <Area
              type="monotone"
              dataKey="btc"
              stroke="#2D3A5C"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#chartGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}