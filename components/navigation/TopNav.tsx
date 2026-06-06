import Link from 'next/link'
import Image from 'next/image'

export default function TopNav() {
  return (
    <header className="fixed top-0 w-full z-50 glass-header flex justify-between items-center h-16 px-6 md:px-10">
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary-container rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-on-primary-container text-xl">menu_book</span>
          </div>
          <div className="font-headline text-xl font-bold tracking-tight text-on-background">Lectern</div>
        </Link>
      </div>
      <nav className="hidden md:flex items-center gap-8 text-body-md font-medium text-on-surface-variant">
        <Link href="/catalog" className="hover:text-primary transition-colors">Courses</Link>
        <Link href="/catalog" className="hover:text-primary transition-colors">Workshops</Link>
        <Link href="#" className="hover:text-primary transition-colors">Mentors</Link>
        <Link href="/admin" className="hover:text-primary transition-colors">Admin</Link>
      </nav>
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="hidden md:block px-4 py-2 text-body-md font-semibold text-primary hover:text-primary-container transition-colors">
          Login
        </Link>
        <Link href="/dashboard" className="hover:opacity-80 transition-opacity w-8 h-8 rounded-full overflow-hidden border border-outline-variant">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCumHStIMS3UTiDI0rtMzIy-Vlv2XbdNEaYPfIbPeehWPrN1ApvVOeZfT-4JRbCktIKU0gqsiBFfudJHOWqrxkGxxtMgIaKWmqNBeDIgxLS1yG5pEYozLR1K0pjo344SD9efALVCYH0iUnseuCXdv8Abk4jpMS4PyqJb6NknTmFGiSYQvVNX42hINNi5aOrg8NkJDlVqTH219b5VsX2VWpr3_nzh7Fs3XRzhnMZTSbYKsX0gCIwh3LL3zsaaGK0jTLyfZQvIEN7TzA"
            alt="User profile photo"
            width={32}
            height={32}
            className="w-full h-full object-cover"
          />
        </Link>
      </div>
    </header>
  )
}
