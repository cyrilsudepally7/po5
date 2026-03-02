import { Sidebar } from '@/components/Sidebar'
import { Topbar } from '@/components/Topbar'
import { MotionShell } from '@/components/MotionShell'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#07080A]">
      <Sidebar />
      <Topbar />
      <main className="ml-64 pt-14 min-h-screen">
        <MotionShell>{children}</MotionShell>
      </main>
    </div>
  )
}
