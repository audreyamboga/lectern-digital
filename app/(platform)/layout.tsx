import type { ReactNode } from 'react'
import StudentSidebar from '@/components/navigation/StudentSidebar'
import AdminSidebar from '@/components/navigation/AdminSidebar'
import MobileBottomNav from '@/components/navigation/MobileBottomNav'
import type { UserRole } from '@/lib/types'

export default function PlatformLayout({ children }: { children: ReactNode }) {
  // Hardcoded until Supabase auth is added — replace with: await supabase.auth.getUser()
  const role = 'student' as UserRole
  const mainMargin = role === 'admin' ? 'lg:ml-80' : 'lg:ml-64'

  return (
    <div className="flex min-h-screen bg-background text-on-background antialiased">
      {role === 'admin' ? <AdminSidebar /> : <StudentSidebar />}
      <main className={`flex-1 ${mainMargin} p-6 lg:p-10 max-w-[1440px] pb-24 lg:pb-10`}>
        {children}
      </main>
      <MobileBottomNav role={role} />
    </div>
  )
}
