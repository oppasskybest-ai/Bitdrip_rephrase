import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AccountInterface } from 'starknet'

interface WalletStore {
  address: string | null
  walletName: string | null
  isConnected: boolean
  account: AccountInterface | null
  setWallet: (address: string, walletName: string, account: AccountInterface) => void
  disconnect: () => void
}

export const useWalletStore = create<WalletStore>()(
  persist(
    (set) => ({
      address: null,
      walletName: null,
      account: null,
      isConnected: false,
      setWallet: (address, walletName, account) =>
        set({ address, walletName, account, isConnected: true }),
      disconnect: () =>
        set({ address: null, walletName: null, account: null, isConnected: false }),
    }),
    {
      name: 'wallet-storage',
      // exclude account — AccountInterface is not JSON serializable
      partialize: (state) => ({
        address: state.address,
        walletName: state.walletName,
        isConnected: state.isConnected,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) (state as WalletStore).account = null
      },
    }
  )
)
