'use client'

import { PageWrapper } from '@/components/layout/PageWrapper'
import { Card } from '@/components/ui/Card'
import { CreatePlanForm } from '@/components/dca/CreatePlanForm'

export default function CreatePlanPage() {
  return (
    <PageWrapper>
      <div className="max-w-2xl">
        <h1 className="font-syne text-3xl font-bold mb-2">Create DCA Plan</h1>
        <p className="text-gray-600 mb-8">Set up a recurring Bitcoin investment plan</p>
        <Card>
          <CreatePlanForm />
        </Card>
      </div>
    </PageWrapper>
  )
}