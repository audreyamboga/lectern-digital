import HeroBanner from '@/components/dashboard/HeroBanner'
import ProgressMetrics from '@/components/dashboard/ProgressMetrics'
import ContinueWatching from '@/components/dashboard/ContinueWatching'
import StatisticWidget from '@/components/dashboard/StatisticWidget'
import AICoachWidget from '@/components/dashboard/AICoachWidget'
import RecentActivity from '@/components/dashboard/RecentActivity'

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-8">
        <HeroBanner />
        <ProgressMetrics />
        <ContinueWatching />
      </div>
      <div className="lg:col-span-4 space-y-8">
        <StatisticWidget />
        <AICoachWidget />
        <RecentActivity />
      </div>
    </div>
  )
}
