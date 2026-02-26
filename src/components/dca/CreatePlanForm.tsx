'use client'

import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { usePlanStore } from '@/store/usePlanStore'
import { useWalletStore } from '@/store/useWalletStore'
import toast from 'react-hot-toast'

type FormInput = {
  frequency: 'Daily' | 'Weekly' | 'Monthly'
  amount: string
  startDate: string
}

export function CreatePlanForm() {
  const router = useRouter()
  const { createPlan, isLoading } = usePlanStore()
  const { isConnected } = useWalletStore()
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInput>({
    defaultValues: {
      frequency: 'Weekly',
      amount: '50',
      startDate: new Date().toISOString().split('T')[0],
    },
  })

  const onSubmit = async (raw: FormInput) => {
    const amount = parseFloat(raw.amount)

    if (isNaN(amount) || amount < 10) {
      setError('Minimum amount is $10')
      return
    }

    if (!isConnected) {
      toast.error('Please reconnect your wallet')
      router.push('/connect')
      return
    }

    setError(null)
    try {
      await createPlan({
        frequency: raw.frequency,
        amount,
        startDate: raw.startDate,
      })
      router.push('/dashboard/dca-plan')
    } catch (err: any) {
      setError(err.message || 'Failed to create plan')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-sm">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Frequency</label>
        <Select {...register('frequency')}>
          <option value="Daily">Daily</option>
          <option value="Weekly">Weekly</option>
          <option value="Monthly">Monthly</option>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Amount (USD)</label>
        <Input
          type="number"
          step="0.01"
          min="10"
          placeholder="50.00"
          {...register('amount', { required: 'Amount is required' })}
        />
        <p className="text-xs text-gray-400 mt-1.5">Minimum: $10 USD</p>
        {errors.amount && (
          <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Start Date</label>
        <Input
          type="date"
          min={new Date().toISOString().split('T')[0]}
          {...register('startDate', { required: 'Start date is required' })}
        />
        {errors.startDate && (
          <p className="text-red-500 text-sm mt-1">{errors.startDate.message}</p>
        )}
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Creating...' : 'Create Plan'}
        </Button>
      </div>
    </form>
  )
}
