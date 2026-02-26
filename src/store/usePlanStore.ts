import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { bitdripService } from '@/lib/services/bitdripService'
import { useWalletStore } from './useWalletStore'
import toast from 'react-hot-toast'

export interface Plan {
  id: string
  frequency: 'Daily' | 'Weekly' | 'Monthly'
  amount: number
  startDate: string
  status: 'active' | 'paused' | 'cancelled'
  createdAt: string
  txHash?: string
}

interface PlanStore {
  activePlan: Plan | null
  isLoading: boolean
  setActivePlan: (plan: Plan) => void
  createPlan: (planData: Omit<Plan, 'id' | 'status' | 'createdAt' | 'txHash'>) => Promise<void>
  cancelPlan: () => Promise<void>
}

export const usePlanStore = create<PlanStore>()(
  persist(
    (set, get) => ({
      activePlan: null,
      isLoading: false,

      setActivePlan: (plan) => set({ activePlan: plan }),

      createPlan: async (planData) => {
        set({ isLoading: true })
        try {
          // FIX: check isConnected (not account) since account is null after refresh
          const { account, isConnected } = useWalletStore.getState()
          if (!isConnected) throw new Error('No account connected')

          const { txHash } = await bitdripService.createPlan(account, {
            ...planData,
            startDate: new Date(planData.startDate).getTime(),
          })

          const newPlan: Plan = {
            id: crypto.randomUUID(),
            ...planData,
            status: 'active',
            createdAt: new Date().toISOString(),
            txHash,
          }
          set({ activePlan: newPlan })
          toast.success('DCA Plan created successfully! 🎉')
        } catch (error: any) {
          toast.error(error.message || 'Failed to create plan')
          throw error
        } finally {
          set({ isLoading: false })
        }
      },

      cancelPlan: async () => {
        const plan = get().activePlan
        if (!plan) return
        set({ isLoading: true })
        try {
          const { account, isConnected } = useWalletStore.getState()
          if (!isConnected) throw new Error('No account connected')

          await bitdripService.cancelPlan(account, plan.id)
          set({ activePlan: null })
          toast.success('Plan cancelled')
        } catch (error: any) {
          toast.error(error.message || 'Failed to cancel plan')
          throw error
        } finally {
          set({ isLoading: false })
        }
      },
    }),
    { name: 'plan-storage' }
  )
)