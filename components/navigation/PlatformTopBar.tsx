'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'

const PAGE_NAMES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/catalog':   'Course Catalog',
  '/admin':     'Admin Overview',
}

export default function PlatformTopBar() {
  const pathname = usePathname()
  const router = useRouter()
  const pageName = PAGE_NAMES[pathname] ?? 'Page'

  return (
    <div className="flex items-center gap-4 mb-8 pb-5 border-b border-surface-container-highest">
      <button
        type="button"
        onClick={() => router.back()}
        className="flex items-center justify-center w-9 h-9 rounded-xl border border-outline-variant hover:border-primary hover:text-primary text-on-surface-variant transition-all"
        aria-label="Go back"
      >
        <span className="material-symbols-outlined text-xl">arrow_back</span>
      </button>

      <nav className="flex items-center gap-1.5 text-sm text-on-surface-variant">
        <Link href="/" className="hover:text-primary transition-colors font-medium">
          Home
        </Link>
        <span className="material-symbols-outlined text-[14px]">chevron_right</span>
        <span className="text-on-surface font-semibold">{pageName}</span>
      </nav>

      <div className="ml-auto hidden md:flex items-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">home</span>
          Back to Home
        </Link>
      </div>
    </div>
  )
}
