import type { ReactNode } from 'react'
import TopNav from '@/components/navigation/TopNav'
import HomeMobileNav from '@/components/home/HomeMobileNav'
import HomeFooter from '@/components/home/HomeFooter'

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <TopNav />
      <div className="pt-16 pb-24 md:pb-0">{children}</div>
      <HomeFooter />
      <HomeMobileNav />
    </>
  )
}
