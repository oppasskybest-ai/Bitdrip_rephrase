'use client'

import { ReactNode } from 'react'
import { StarknetConfig, publicProvider } from '@starknet-react/core'
import { mainnet } from '@starknet-react/chains'
import { connectors } from './connectors'

export function StarknetProvider({ children }: { children: ReactNode }) {
  return (
    <StarknetConfig
      autoConnect
      chains={[mainnet]}
      provider={publicProvider()}
      connectors={connectors}
    >
      {children}
    </StarknetConfig>
  )
}