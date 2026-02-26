'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { PageWrapper } from '@/components/layout/PageWrapper'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useWalletStore } from '@/store/useWalletStore'
import { useTransactionStore } from '@/store/useTransactionStore'
import { bitdripService } from '@/lib/services/bitdripService'
import toast from 'react-hot-toast'

const schema = z.object({
  toAddress: z.string().min(1, 'Address is required'),
  amount: z.string().transform((val) => parseFloat(val)).pipe(
    z.number().min(0.01, 'Amount must be at least 0.01')
  ),
})

type FormInput = {
  toAddress: string
  amount: string
}

type FormData = {
  toAddress: string
  amount: number
}

export default function WithdrawalPage() {
  const router = useRouter()
  const { account, address } = useWalletStore()
  const addTransaction = useTransactionStore(s => s.addTransaction)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormInput>({
    defaultValues: {
      toAddress: address || '',
      amount: '',
    },
  })

  const onSubmit = async (raw: FormInput) => {
    const data: FormData = {
      toAddress: raw.toAddress,
      amount: parseFloat(raw.amount),
    }

    if (isNaN(data.amount) || data.amount < 0.01) {
      toast.error('Amount must be at least 0.01')
      return
    }

    if (!address) {
      toast.error('Wallet not connected')
      return
    }

    setIsSubmitting(true)
    try {
      const { txHash } = await bitdripService.withdraw(account, data.toAddress, data.amount)
      addTransaction({
        type: 'Withdrawal',
        amount: data.amount,
        currency: 'USD',
        status: 'confirmed',
        timestamp: Date.now(),
        txHash,
      })
      toast.success('Withdrawal confirmed!')
      router.push('/dashboard/history')
    } catch (error: any) {
      toast.error(error.message || 'Withdrawal failed')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl">
        <h1 className="font-syne text-3xl font-bold mb-2">Withdrawal</h1>
        <p className="text-gray-600 mb-8">Withdraw funds from your Bitdrip account</p>
        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Withdrawal Address
              </label>
              <Input
                {...register('toAddress', { required: 'Address is required' })}
                disabled={isSubmitting}
                placeholder="0x..."
              />
              {errors.toAddress && (
                <p className="text-red-500 text-sm mt-1">{errors.toAddress.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Amount (USD)
              </label>
              <Input
                type="number"
                step="0.01"
                min="0.01"
                placeholder="0.00"
                {...register('amount', { required: 'Amount is required' })}
                disabled={isSubmitting}
              />
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount.message}</p>
              )}
            </div>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Processing...' : 'Confirm Withdrawal'}
            </Button>
          </form>
        </Card>
      </div>
    </PageWrapper>
  )
}
