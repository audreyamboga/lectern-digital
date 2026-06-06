'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navItems = [
  { label: 'Dashboard',     href: '/dashboard', icon: 'dashboard'          },
  { label: 'Course Catalog', href: '/catalog',   icon: 'explore'            },
  { label: 'Certificates',  href: '#',           icon: 'workspace_premium'  },
]

export default function StudentSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex flex-col w-64 fixed inset-y-0 left-0 bg-white border-r border-surface-container-highest z-50">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center text-white">
          <span className="material-symbols-outlined">menu_book</span>
        </div>
        <span className="font-headline text-2xl font-bold text-on-background">Lectern</span>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        <p className="px-4 text-[10px] font-bold uppercase tracking-wider text-outline mb-2">Overview</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-semibold ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-outline hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}

        <p className="px-4 text-[10px] font-bold uppercase tracking-wider text-outline mb-2 mt-8">Account</p>
        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-outline hover:bg-surface-container-low rounded-xl transition-colors">
          <span className="material-symbols-outlined">settings</span>
          Settings
        </Link>
        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-error hover:bg-error/5 rounded-xl transition-colors">
          <span className="material-symbols-outlined">logout</span>
          Logout
        </Link>
      </nav>

      <div className="p-6 border-t border-surface-container-highest">
        <div className="flex items-center gap-3">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHRSQKqUHAFq-XlXoULUzIAP6uMuxZ3y2mFCRI2R3euC4gXMQqX71jdFS3CV7Gh-4KgHPWDFTv6HRSYBOsy1D5ItENejK5cTO4npyOM3SYvLUmIhzZwV5NYiGNaXBqZKhOHzr2f2x8yllbbOpwRIaBDFREPuBt39HVVcZT-1m_IW1E-miJoLgUc6OXm4UitN3IDQ3t-TnBXtsPk4f6fWoSoWPisiCEzpcL_sTUPBw_CVWmaHN-7RkOUFuxdoQVl5tLYHA_lEKnedc"
            alt="Alex Mercer"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">Alex Mercer</p>
            <p className="text-[10px] text-outline">Advanced Student</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
