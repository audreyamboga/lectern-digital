import type { MetricCardData } from '@/lib/types'

export default function MetricCard({
  icon, iconBg, iconColor, badgeText, badgeStyle,
  label, value, sparkBars, showTrendIcon,
}: MetricCardData) {
  return (
    <div className="bg-white border border-surface-container-high rounded-xl p-6 soft-elevation flex flex-col justify-between min-h-[160px]">
      <div className="flex justify-between items-start">
        <div className={`p-2 ${iconBg} rounded-lg`}>
          <span className={`material-symbols-outlined ${iconColor}`}>{icon}</span>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${badgeStyle}`}>
          {showTrendIcon && <span className="material-symbols-outlined text-sm">trending_up</span>}
          {badgeText}
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="font-label-sm text-on-surface-variant uppercase tracking-wider mb-1">{label}</p>
          <p className="font-headline text-3xl text-on-background">{value}</p>
        </div>
        <div className="h-8 flex items-end gap-0.5">
          {sparkBars.map((bar, i) => (
            <div
              key={i}
              className={`w-1 rounded-t-sm ${bar.color ?? 'bg-primary-container'}`}
              style={{ height: bar.height }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
