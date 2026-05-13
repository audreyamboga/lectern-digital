const filters = ['All Topics', 'Development', 'Artificial Intelligence', 'Design Systems', 'Data Science']

export default function FilterPills() {
  return (
    <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar">
      {filters.map((filter, i) => (
        <button
          key={filter}
          type="button"
          className={`whitespace-nowrap px-6 py-2.5 rounded-full font-label-sm transition-all active:scale-95 ${
            i === 0
              ? 'bg-primary text-white shadow-md shadow-primary/20'
              : 'bg-white border border-outline-variant text-on-surface hover:border-primary hover:text-primary'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
