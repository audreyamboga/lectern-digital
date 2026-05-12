import HeroSection from '@/components/home/HeroSection'
import BentoGrid from '@/components/home/BentoGrid'
import PlatformPreview from '@/components/home/PlatformPreview'
import FinalCTA from '@/components/home/FinalCTA'

export default function HomePage() {
  return (
    <main className="w-full max-w-7xl mx-auto px-6 md:px-10 space-y-section-gap pt-12">
      <HeroSection />
      <BentoGrid />
      <PlatformPreview />
      <FinalCTA />
    </main>
  )
}
