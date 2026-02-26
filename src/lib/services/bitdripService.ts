import type { AccountInterface } from 'starknet'

export interface PlanData {
  frequency: 'Daily' | 'Weekly' | 'Monthly'
  amount: number
  startDate: number
}

export interface Transaction {
  id: string
  type: 'DCA Buy' | 'Deposit' | 'Withdrawal'
  amount: number
  currency: 'USD' | 'BTC'
  status: 'confirmed' | 'pending' | 'failed'
  timestamp: number
  txHash?: string
}

class BitdripService {
  async createPlan(account: AccountInterface | null, plan: PlanData): Promise<{ txHash: string }> {
    await new Promise(r => setTimeout(r, 1800))
    return { txHash: '0x' + Math.random().toString(16).slice(2, 18) }
  }

  async cancelPlan(account: AccountInterface | null, planId: string): Promise<{ txHash: string }> {
    await new Promise(r => setTimeout(r, 1000))
    return { txHash: '0x' + Math.random().toString(16).slice(2, 18) }
  }

  async deposit(account: AccountInterface | null, amount: number): Promise<{ txHash: string }> {
    await new Promise(r => setTimeout(r, 1500))
    return { txHash: '0x' + Math.random().toString(16).slice(2, 18) }
  }

  async withdraw(account: AccountInterface | null, to: string, amount: number): Promise<{ txHash: string }> {
    await new Promise(r => setTimeout(r, 1500))
    return { txHash: '0x' + Math.random().toString(16).slice(2, 18) }
  }

  async getTransactionHistory(_address: string): Promise<Transaction[]> {
    return [
      {
        id: 'mock-1',
        type: 'Deposit',
        amount: 1000,
        currency: 'USD',
        status: 'confirmed',
        timestamp: Date.now() - 86400000,
        txHash: '0x123abc456def',
      },
      {
        id: 'mock-2',
        type: 'DCA Buy',
        amount: 0.00015,
        currency: 'BTC',
        status: 'confirmed',
        timestamp: Date.now() - 43200000,
        txHash: '0x789ghi012jkl',
      },
    ]
  }
}

export const bitdripService = new BitdripService()
