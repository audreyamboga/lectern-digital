const categories = [
  { icon: 'terminal',     title: 'Systems Engineering', desc: 'High-performance Rust & Go architectures.',  color: 'bg-tertiary-container/10 text-tertiary'   },
  { icon: 'psychology',   title: 'Applied AI',           desc: 'Building production-ready LLM agents.',      color: 'bg-primary-container/10 text-primary'     },
  { icon: 'architecture', title: 'Frontend Mastery',     desc: 'Advanced React & Design Systems.',           color: 'bg-secondary-container/10 text-secondary' },
]

export default function BentoGrid() {
  return (
    <section className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div className="max-w-xl">
          <h2 className="font-headline text-headline-lg text-on-background">Explore Workshops</h2>
          <p className="font-body text-body-md text-on-surface-variant mt-2">
            Specialized tracks designed to bridge the gap between theory and industry application.
          </p>
        </div>
        <a href="#" className="text-primary font-semibold flex items-center gap-1 group">
          View all categories
          <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-bento-gap">
        {/* Featured large card */}
        <div className="bento-card md:col-span-8 p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-[9rem]">rocket_launch</span>
          </div>
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <span className="bg-secondary-container/10 text-secondary px-3 py-1 rounded-full font-label-sm text-xs mb-6 inline-block">
                MOST POPULAR
              </span>
              <h3 className="font-headline text-headline-lg text-on-background mb-4">Applied Product Design</h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Master the end-to-end design process from discovery to high-fidelity handoff in modern production environments.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">groups</span>
                <span className="text-sm font-medium">4.2k Enrolled</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <span className="text-sm font-medium">12 Weeks</span>
              </div>
            </div>
          </div>
        </div>
        {/* Stats card */}
        <div className="bento-card md:col-span-4 p-8 bg-surface-container-low flex flex-col justify-center items-center text-center">
          <div className="w-24 h-24 rounded-full border-4 border-primary/20 flex items-center justify-center mb-6 relative">
            <span className="font-headline text-headline-lg text-primary">98%</span>
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle className="text-primary" cx="48" cy="48" r="44" fill="transparent" stroke="currentColor" strokeWidth="4" strokeDasharray="276" strokeDashoffset="20" />
            </svg>
          </div>
          <h4 className="font-headline text-xl text-on-surface mb-2">Success Rate</h4>
          <p className="font-body text-body-md text-on-surface-variant">Completion rate among our active workshop participants.</p>
        </div>
        {/* Category cards */}
        {categories.map((cat) => (
          <div key={cat.title} className="bento-card md:col-span-4 p-6 flex flex-col items-start gap-4">
            <div className={`w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center`}>
              <span className="material-symbols-outlined">{cat.icon}</span>
            </div>
            <div>
              <h4 className="font-headline text-lg font-bold">{cat.title}</h4>
              <p className="text-sm text-on-surface-variant mt-1">{cat.desc}</p>
            </div>
            <button type="button" className="mt-auto text-primary font-bold text-sm">Explore path</button>
          </div>
        ))}
      </div>
    </section>
  )
}
