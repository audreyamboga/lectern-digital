export default function SearchBar() {
  return (
    <div className="relative w-full max-w-3xl group">
      <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">search</span>
      <input
        type="text"
        placeholder="Search for courses, skills, or instructors..."
        className="w-full bg-white border border-outline-variant rounded-full py-4 pl-14 pr-6 text-on-background placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all shadow-sm"
      />
    </div>
  )
}
