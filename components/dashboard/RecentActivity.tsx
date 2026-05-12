const activities = [
  { id: 'assign-1',  primary: true,  title: 'Assignment Submitted', desc: 'Graph Theory Problem Set 3',   time: '10:30 AM'  },
  { id: 'chapter-1', primary: false, title: 'Chapter Completed',    desc: 'Neural Networks: Foundations', time: 'Yesterday' },
]

export default function RecentActivity() {
  return (
    <section className="bg-white rounded-[2rem] p-8 border border-surface-container-highest">
      <h2 className="font-headline font-bold mb-6">Recent Activity</h2>
      <div className="space-y-6">
        {activities.map((a) => (
          <div key={a.id} className="flex gap-4">
            <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${a.primary ? 'bg-primary ring-4 ring-primary/10' : 'bg-surface-container'}`} />
            <div>
              <p className="text-xs font-bold">{a.title}</p>
              <p className="text-xs text-outline mt-1">{a.desc}</p>
              <p className="text-[10px] text-outline mt-1">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="w-full mt-8 py-3 bg-surface-container text-on-surface font-bold text-xs rounded-xl hover:bg-surface-container-highest transition-colors">
        See All Activity
      </button>
    </section>
  )
}
