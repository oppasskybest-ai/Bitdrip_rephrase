'use client'

import Link from 'next/link'
import { usePlanStore } from '@/store/usePlanStore'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Tag } from '@/components/ui/Tag'
import { CalendarRange } from 'lucide-react'

export function ActivePlanCard() {
  const activePlan = usePlanStore(state => state.activePlan)

  if (!activePlan) {
    return (
      <Card className="flex flex-col justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-2 font-medium">Active Plan</p>
          <p className="font-syne text-xl font-bold text-gray-900">No plan activated</p>
          <p className="text-sm text-red-500 mt-1">Next Execution: <span className="font-semibold">Inactive</span></p>
        </div>
        <div className="mt-6">
          <Link href="/dashboard/create-plan">
            <Button variant="outline" size="sm">Create Plan</Button>
          </Link>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500 mb-2 font-medium">Active Plan</p>
          <p className="font-syne text-2xl font-bold text-gray-900">${activePlan.amount} USD</p>
          <div className="mt-3 space-y-1">
            <p className="text-sm text-gray-600">
              <span className="font-medium">Frequency:</span> {activePlan.frequency}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-medium">Next Execution:</span> {activePlan.startDate}
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <Tag variant="success">Active</Tag>
          <Link href="/dashboard/create-plan">
            <Button variant="ghost" size="sm">Edit Plan</Button>
          </Link>
        </div>
      </div>
    </Card>
  )
}