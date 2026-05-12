export default function HeroBanner() {
  return (
    <section className="relative bg-primary-container rounded-[2rem] p-8 lg:p-12 overflow-hidden text-white">
      <div className="relative z-10 max-w-lg">
        <p className="text-sm font-semibold opacity-80 mb-2 uppercase tracking-widest">Online Course</p>
        <h1 className="font-headline text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
          Good morning, Alex. <br />
          <span className="opacity-80 font-normal">Sharpen Your Skills with Professional Courses</span>
        </h1>
        <button type="button" className="bg-white text-on-background px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
          Join Now
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </button>
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 flex items-center justify-center">
        <span className="material-symbols-outlined text-[300px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
      </div>
    </section>
  )
}
