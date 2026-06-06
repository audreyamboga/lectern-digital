import Link from 'next/link'

// TODO: replace hardcoded active with usePathname() when converting to 'use client'
const tabs = [
  { label: 'Home',     href: '/',          icon: 'home',   active: true  },
  { label: 'Explore',  href: '/catalog',   icon: 'search', active: false },
  { label: 'My Class', href: '/dashboard', icon: 'school', active: false },
  { label: 'Profile',  href: '#',          icon: 'person', active: false },
]

export default function HomeMobileNav() {
  return (
    <nav className="fixed bottom-0 w-full z-50 glass border-t border-outline-variant md:hidden">
      <ul className="flex justify-around items-center h-20 pb-4">
        {tabs.map((tab) => (
          <li key={tab.label}>
            <Link
              href={tab.href}
              className={`flex flex-col items-center justify-center ${tab.active ? 'text-primary' : 'text-on-surface-variant'}`}
            >
              <span
                className="material-symbols-outlined"
                style={tab.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {tab.icon}
              </span>
              <span className="text-[10px] font-bold uppercase mt-1">{tab.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
