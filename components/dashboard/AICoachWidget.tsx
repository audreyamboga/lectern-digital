export default function AICoachWidget() {
  return (
    <section className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10 relative overflow-hidden group">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center">
          <span className="material-symbols-outlined">smart_toy</span>
        </div>
        <div>
          <h3 className="font-headline font-bold text-on-background">Lectern Coach</h3>
          <p className="text-[10px] text-primary font-bold uppercase">Online Now</p>
        </div>
      </div>
      <div className="bg-white p-4 rounded-2xl rounded-tl-none text-sm text-on-surface-variant leading-relaxed shadow-sm mb-6 border border-surface-container-highest">
        &ldquo;Hi Alex! I noticed you struggled slightly with Graph Theory. Want to review concepts before the next module?&rdquo;
      </div>
      <div className="relative">
        <input
          type="text"
          placeholder="Ask Lectern Coach anything..."
          className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary shadow-sm placeholder:text-outline"
        />
        <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-primary">
          <span className="material-symbols-outlined text-sm">send</span>
        </button>
      </div>
      <div className="absolute -bottom-4 -right-4 text-primary/5 group-hover:scale-110 transition-transform duration-500">
        <span className="material-symbols-outlined text-[120px]">psychology</span>
      </div>
    </section>
  )
}
