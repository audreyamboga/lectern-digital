import type { ReactNode } from 'react'
import StudentSidebar from '@/components/navigation/StudentSidebar'
import MobileBottomNav from '@/components/navigation/MobileBottomNav'
import PlatformTopBar from '@/components/navigation/PlatformTopBar'
import PlatformFooter from '@/components/navigation/PlatformFooter'

export default function PlatformLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-on-background antialiased">
      <StudentSidebar />
      <main className="flex-1 lg:ml-64 p-6 lg:p-10 max-w-[1440px] pb-24 lg:pb-10 flex flex-col">
        <PlatformTopBar />
        <div className="flex-1">{children}</div>
        <PlatformFooter />
      </main>
      <MobileBottomNav role="student" />
    </div>
  )
}
