'use client'

import { useAccount, useConnect, useDisconnect, useNetwork } from '@starknet-react/core'
import { useWalletStore } from '@/store/useWalletStore'
import { useEffect } from 'react'
import type { AccountInterface } from 'starknet'

export function useStarknetWallet() {
  const { address, isConnected, account } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const { chain } = useNetwork()
  const { setWallet, disconnect: disconnectStore } = useWalletStore()

  useEffect(() => {
    if (isConnected && address && account) {
      // Cast to AccountInterface which is the correct shared type
      setWallet(address, (account as any).connectorId || '', account as unknown as AccountInterface)
      document.cookie = `wallet_connected=true; path=/; max-age=604800; SameSite=Lax`
    } else {
      disconnectStore()
      document.cookie = 'wallet_connected=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isConnected, address, account])

  return { address, isConnected, account, chain, connect, connectors, disconnect }
}
