const chartBars = [
  { height: '40%' }, { height: '60%' }, { height: '85%' },
  { height: '50%' }, { height: '70%' }, { height: '90%' }, { height: '65%' },
]

export default function EngagementChart() {
  return (
    <div className="bg-white p-6 rounded-xl border border-outline-variant soft-elevation">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-headline text-lg">Workshop Engagement Trends</h3>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-surface-container-low rounded-full text-xs font-medium cursor-pointer">Last 7 Days</span>
          <span className="px-3 py-1 text-on-surface-variant hover:bg-surface-container-low rounded-full text-xs font-medium cursor-pointer transition-colors">Last 30 Days</span>
        </div>
      </div>
      <div className="h-64 w-full bg-surface-container-low/30 rounded-lg flex items-end justify-between px-10 pb-4">
        {chartBars.map((bar, i) => (
          <div
            key={i}
            className="w-12 bg-primary/20 rounded-t-lg hover:bg-primary/40 transition-colors"
            style={{ height: bar.height }}
          />
        ))}
      </div>
    </div>
  )
}
