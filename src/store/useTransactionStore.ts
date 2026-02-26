import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { bitdripService, Transaction } from '@/lib/services/bitdripService'
import { useWalletStore } from './useWalletStore'

interface TransactionStore {
  transactions: Transaction[]
  isLoading: boolean
  addTransaction: (tx: Omit<Transaction, 'id'>) => void
  fetchTransactions: () => Promise<void>
  clear: () => void
}

export const useTransactionStore = create<TransactionStore>()(
  persist(
    (set, get) => ({
      transactions: [],
      isLoading: false,

      addTransaction: (tx) => {
        const newTx: Transaction = { id: crypto.randomUUID(), ...tx }
        set({ transactions: [newTx, ...get().transactions] })
      },

      fetchTransactions: async () => {
        const address = useWalletStore.getState().address
        if (!address) return
        set({ isLoading: true })
        try {
          const fetched = await bitdripService.getTransactionHistory(address)
          set(state => ({
            // FIX: merge fetched with local — don't overwrite locally added transactions
            transactions: [
              ...fetched,
              ...state.transactions.filter(
                local => !fetched.some(f => f.id === local.id)
              ),
            ],
          }))
        } catch (err) {
          console.error('Failed to fetch transactions:', err)
        } finally {
          set({ isLoading: false })
        }
      },

      clear: () => set({ transactions: [] }),
    }),
    { name: 'transactions-storage' }
  )
)