'use client'

import Link from 'next/link'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { PlanCard } from '@/components/dca/PlanCard'
import { usePlanStore } from '@/store/usePlanStore'

export default function DcaPlanPage() {
  const activePlan = usePlanStore(state => state.activePlan)

  return (
    <PageWrapper>
      <div className="max-w-3xl">
        <h1 className="font-syne text-3xl font-bold mb-2">DCA Plan</h1>
        <p className="text-gray-600 mb-8">Manage your automated Bitcoin purchases</p>

        {!activePlan ? (
          <Card>
            <EmptyState
              icon="📅"
              title="No active DCA Plans"
              description="Start automating your Bitcoin accumulation on Starknet"
            >
              <Link href="/dashboard/create-plan">
                <Button>Create Plan</Button>
              </Link>
            </EmptyState>
          </Card>
        ) : (
          <PlanCard plan={activePlan} />
        )}
      </div>
    </PageWrapper>
  )
}