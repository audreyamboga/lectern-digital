'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navItems = [
  { label: 'Overview',         href: '/admin', icon: 'dashboard'   },
  { label: 'Attendees',        href: '#',      icon: 'groups'      },
  { label: 'Workshop Assets',  href: '#',      icon: 'inventory_2' },
  { label: 'Analytics',        href: '#',      icon: 'monitoring'  },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex flex-col p-6 gap-2 bg-surface-container-low h-full w-80 fixed inset-y-0 left-0 z-[60] border-r border-outline-variant">
      <div className="flex items-center gap-4 p-4 mb-8">
        <div className="h-12 w-12 rounded-lg overflow-hidden border-2 border-primary-container">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDh3tLQXdSDq4QVdDSANZphuYYwXgDa00hUHStZwLdsJtJ6nylTe5PeMAwQDFF3v61p2wkwu7FIsdkYjWfFHw8DysqOEGXsAFWo3OGGMpP-F4eLbbLcxP2eKFISEJ5Ru5P5o8YgsTLVHrvNjdaDVxnOIy56Dics4WdCGoUewrVxCIviOYsstVrW0LDrw5d-Ro74NTMi5jiHYl0BCNcx3z0_m5XMITfCJ6_L0QG8e15JvHHrGGZDuBqpkojO9C_awQjEYr47BlFyP1M"
            alt="Instructor Portrait"
            width={48}
            height={48}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-headline text-on-background text-lg leading-tight">Alex Mercer</h2>
          <p className="text-[11px] text-on-surface-variant">Workshop Lead</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-primary text-white font-semibold soft-elevation'
                  : 'text-on-surface-variant hover:text-primary hover:bg-white'
              }`}
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          )
        })}
        <div className="mt-auto pt-8">
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-primary transition-all">
            <span className="material-symbols-outlined text-xl">settings</span>
            <span>Settings</span>
          </Link>
        </div>
      </nav>
    </aside>
  )
}
