import Image from 'next/image'

const watchingCourses = [
  {
    id: '1',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAFf-dH0DiWl2-JllK7y5dV34nwoUFCGU0wSZL781S54MNxabMKsifsrjNbvt8RbI74cG-dPBXOXYryvz7LESzns9HXSwJ7B2Ta5w7GEgT4L-5U_O1LgjN5JyMQHN8jUCm2xoDaHEk4PB-mWdUrYWOUgpTHu7DTxQYMuxfM3pqSRYp0bm7YTtvq2GU99K5RXjZwxfkHirZaRHFV_OvMBxmhPtKOlcZEyYl8Hy0o9X5ZxWOGbQ8qrZy5WjYhnuRhTRUmDprXgKg3opI',
    category: 'Computer Science', categoryColor: 'text-primary bg-primary/10',
    progress: '75% Complete', title: 'Advanced Algorithms: Module 4',
    instructor: 'Leonardo Samsul', favorited: false,
  },
  {
    id: '2',
    thumbnail: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGOERGl8SVccDEEUbZcHsSx3JVpJ1gj_WCaeW7xryr26flBW7bwrljbuJ3maQNgkYiW0kKNTMYuMr1HjZV1zo91GJYjBfw2F_NUa8EtevRNkN2Xx8rkmuz65VygPPR-LtXcWq7J3JybwFX3eaLo3jVuwNgxtllYFxh74rsghYCfmM6GOImMLckvLTF8koiZ0aH4QOPqIf7WYFe0Hw5tsyRDJu8WaarJzHMLhwZHV8seEsBOrTQ2KqZq5j_2lZPxleemz5irTknqmw',
    category: 'Psychology', categoryColor: 'text-secondary bg-secondary/10',
    progress: '30% Complete', title: 'Cognitive Psychology: Foundations',
    instructor: 'Bayu Salto', favorited: true,
  },
]

export default function ContinueWatching() {
  return (
    <section>
      <div className="flex justify-between items-center mb-6">
        <h2 className="font-headline text-2xl font-bold">Continue Watching</h2>
        <div className="flex gap-2">
          <button type="button" className="w-10 h-10 rounded-full bg-white border border-surface-container-highest flex items-center justify-center text-outline hover:text-on-surface">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button type="button" className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-container">
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {watchingCourses.map((course) => (
          <div key={course.id} className="bg-white rounded-3xl overflow-hidden border border-surface-container-highest group">
            <div className="h-48 bg-surface-container relative">
              <Image src={course.thumbnail} alt={course.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-full p-2">
                <span
                  className={`material-symbols-outlined text-sm ${course.favorited ? 'text-primary' : ''}`}
                  style={course.favorited ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >favorite</span>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-[10px] font-bold uppercase ${course.categoryColor} px-2 py-1 rounded-md`}>{course.category}</span>
                <span className="text-[10px] font-bold text-outline uppercase">{course.progress}</span>
              </div>
              <h3 className="font-bold text-lg mb-4">{course.title}</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-surface-variant" />
                  <span className="text-xs text-outline">{course.instructor}</span>
                </div>
                <button type="button" className="text-primary font-bold text-sm">Resume</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
