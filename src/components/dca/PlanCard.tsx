'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { AnimatePresence } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Tag } from '@/components/ui/Tag'
import { Dialog } from '@/components/ui/Dialog'
import { usePlanStore } from '@/store/usePlanStore'

interface PlanCardProps {
  plan: {
    id: string
    frequency: string
    amount: number
    startDate: string
    status: string
    txHash?: string
  }
}

export function PlanCard({ plan }: PlanCardProps) {
  const router = useRouter()
  const { cancelPlan, isLoading } = usePlanStore()
  const [showConfirm, setShowConfirm] = useState(false)

  const handleCancel = async () => {
    await cancelPlan() // toast is shown inside the store action
    setShowConfirm(false)
    router.push('/dashboard/dca-plan')
  }

  return (
    <>
      <Card>
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-syne text-xl font-bold mb-5">Active Plan</h3>
            <div className="space-y-2.5">
              <p className="text-gray-700">
                <span className="font-medium text-gray-500 w-32 inline-block">Frequency:</span>
                {plan.frequency}
              </p>
              <p className="text-gray-700">
                <span className="font-medium text-gray-500 w-32 inline-block">Amount:</span>
                ${plan.amount} USD
              </p>
              <p className="text-gray-700">
                <span className="font-medium text-gray-500 w-32 inline-block">Start Date:</span>
                {plan.startDate}
              </p>
              <p className="text-gray-700">
                <span className="font-medium text-gray-500 w-32 inline-block">Next Execution:</span>
                {plan.startDate}
              </p>
              {plan.txHash && (
                <p className="text-gray-700">
                  <span className="font-medium text-gray-500 w-32 inline-block">Tx Hash:</span>
                  <span className="font-mono text-xs">{plan.txHash.slice(0, 10)}…</span>
                </p>
              )}
            </div>
          </div>
          <Tag variant="success">Active</Tag>
        </div>

        <div className="flex gap-3 mt-8">
          <Link href="/dashboard/create-plan">
            <Button variant="outline">Edit Plan</Button>
          </Link>
          <Button
            variant="outline"
            className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
            onClick={() => setShowConfirm(true)}
            disabled={isLoading}
          >
            Cancel Plan
          </Button>
        </div>
      </Card>

      {/* AnimatePresence in parent so exit animations work */}
      <AnimatePresence>
        {showConfirm && (
          <Dialog onClose={() => setShowConfirm(false)}>
            <div className="p-7">
              <h3 className="font-syne text-xl font-bold mb-3 text-gray-900">Cancel Plan</h3>
              <p className="text-gray-600 mb-7">
                Are you sure you want to cancel your DCA plan? This cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setShowConfirm(false)}
                  disabled={isLoading}
                >
                  Keep it
                </Button>
                <Button
                  onClick={handleCancel}
                  disabled={isLoading}
                  className="bg-red-600 hover:bg-red-700 shadow-red-200"
                >
                  {isLoading ? 'Cancelling...' : 'Yes, Cancel'}
                </Button>
              </div>
            </div>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  )
}