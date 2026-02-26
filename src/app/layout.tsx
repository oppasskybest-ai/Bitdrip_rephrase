import type { Metadata } from 'next'
import { Toaster } from 'react-hot-toast'
import { StarknetProvider } from '@/lib/starknet/provider'
import { ErrorBoundary } from '@/components/ErrorBoundary'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bitdrip — Automate Bitcoin Accumulation',
  description: 'Dollar-cost average Bitcoin on Starknet automatically',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ErrorBoundary>
          <StarknetProvider>
            {children}
            <Toaster
              position="bottom-center"
              toastOptions={{
                style: {
                  background: '#2D3A5C',
                  color: '#fff',
                  fontWeight: 600,
                },
              }}
            />
          </StarknetProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
