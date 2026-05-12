'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { UserRole } from '@/lib/types'

const studentTabs = [
  { label: 'Dash',    href: '/dashboard', icon: 'dashboard' },
  { label: 'Lessons', href: '#',          icon: 'book'      },
  { label: 'Coach',   href: '#',          icon: 'smart_toy' },
  { label: 'Profile', href: '#',          icon: 'person'    },
]

const adminTabs = [
  { label: 'Overview',   href: '/admin', icon: 'dashboard'   },
  { label: 'Attendees',  href: '#',      icon: 'groups'      },
  { label: 'Analytics',  href: '#',      icon: 'monitoring'  },
  { label: 'Assets',     href: '#',      icon: 'inventory_2' },
  { label: 'Profile',    href: '#',      icon: 'person'      },
]

export default function MobileBottomNav({ role }: { role: UserRole }) {
  const pathname = usePathname()
  const tabs = role === 'admin' ? adminTabs : studentTabs

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 border-t border-outline-variant flex justify-around items-center h-20 pb-4 px-2 z-50 backdrop-blur-md shadow-lg">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href
        return (
          <Link
            key={tab.label}
            href={tab.href}
            className={`flex flex-col items-center p-2 ${isActive ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {tab.icon}
            </span>
            <span className="text-[10px] font-medium">{tab.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
