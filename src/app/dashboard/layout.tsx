import { Sidebar } from '@/components/layout/Sidebar'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="lg:ml-[260px] flex-1 p-6 md:p-10 mt-16 lg:mt-0 min-h-screen">
        {children}
      </main>
    </div>
  )
}