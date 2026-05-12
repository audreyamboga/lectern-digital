import Link from 'next/link'

export default function HomeFooter() {
  return (
    <footer className="hidden md:block py-16 border-t border-outline-variant bg-surface-container-low mt-20">
      <div className="max-w-7xl mx-auto px-10 flex justify-between items-start">
        <div className="space-y-4">
          <div className="font-headline text-xl font-bold tracking-tight">Lectern</div>
          <p className="text-sm text-on-surface-variant max-w-xs">
            Premium workshop studio for the next generation of digital professionals.
          </p>
        </div>
        <div className="flex gap-16">
          <div className="space-y-4">
            <h5 className="font-bold text-sm uppercase text-on-surface-variant">Platform</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">Courses</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Workshops</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Enterprise</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-sm uppercase text-on-surface-variant">Company</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-10 pt-12 mt-12 border-t border-outline-variant/30 text-xs text-on-surface-variant text-center">
        © 2026 Lectern Digital Workshop. All rights reserved.
      </div>
    </footer>
  )
}
