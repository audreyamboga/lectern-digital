import Link from 'next/link'

export default function PlatformFooter() {
  return (
    <footer className="mt-16 pt-8 border-t border-surface-container-highest">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2 text-on-surface-variant">
          <div className="w-6 h-6 bg-primary-container rounded-md flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary-container text-sm">menu_book</span>
          </div>
          <span className="font-headline font-bold text-sm text-on-background">Lectern</span>
          <span className="text-xs ml-2">© 2026 Lectern Digital Workshop</span>
        </div>

        <nav className="flex items-center gap-6 text-sm text-on-surface-variant">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/catalog" className="hover:text-primary transition-colors">Courses</Link>
          <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
          <Link href="#" className="hover:text-primary transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-primary transition-colors">Help</Link>
        </nav>
      </div>
    </footer>
  )
}
