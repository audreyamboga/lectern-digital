import MetricCard from '@/components/admin/MetricCard'
import EngagementChart from '@/components/admin/EngagementChart'

export default function AdminPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-start md:items-center">
        <div>
          <h2 className="font-headline text-3xl md:text-headline-xl text-on-background">Lectern Digital Workshop</h2>
          <p className="text-on-surface-variant mt-1">Platform performance overview.</p>
        </div>
        <button type="button" className="hidden md:flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity font-label-sm soft-elevation">
          <span className="material-symbols-outlined text-lg">ios_share</span>
          Export Report
        </button>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          icon="payments" iconBg="bg-primary/10" iconColor="text-primary"
          badgeText="14.2%" badgeStyle="text-green-600 bg-green-50" showTrendIcon
          label="Total Revenue" value="$124,500"
          sparkBars={[
            { height: '40%' }, { height: '60%' }, { height: '45%' }, { height: '80%' }, { height: '100%' },
          ]}
        />
        <MetricCard
          icon="groups" iconBg="bg-secondary/10" iconColor="text-secondary"
          badgeText="Target: 4k" badgeStyle="text-primary bg-primary/5"
          label="Active Workshop Attendees" value="3,492"
          sparkBars={[
            { height: '30%', color: 'bg-secondary' }, { height: '50%', color: 'bg-secondary' },
            { height: '70%', color: 'bg-secondary' }, { height: '60%', color: 'bg-secondary' },
            { height: '90%', color: 'bg-secondary' },
          ]}
        />
        <MetricCard
          icon="avg_time" iconBg="bg-tertiary-container/10" iconColor="text-tertiary"
          badgeText="Stable" badgeStyle="text-on-surface-variant bg-surface-container-low"
          label="Avg Session Time" value="42m 12s"
          sparkBars={[
            { height: '50%', color: 'bg-tertiary' }, { height: '40%', color: 'bg-tertiary' },
            { height: '60%', color: 'bg-tertiary' }, { height: '55%', color: 'bg-tertiary' },
            { height: '50%', color: 'bg-tertiary' },
          ]}
        />
      </section>

      <EngagementChart />
    </div>
  )
}
