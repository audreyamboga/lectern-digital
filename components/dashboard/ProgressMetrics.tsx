const courses = [
  { icon: 'data_object',        color: 'bg-secondary/10 text-secondary', label: '2/8 Lessons',  title: 'UI/UX Design' },
  { icon: 'branding_watermark', color: 'bg-tertiary/10 text-tertiary',   label: '3/8 Lessons',  title: 'Branding'     },
  { icon: 'code',               color: 'bg-primary/10 text-primary',     label: '6/12 Lessons', title: 'Front End'    },
]

export default function ProgressMetrics() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {courses.map((course) => (
        <div key={course.title} className="bg-white p-6 rounded-2xl flex items-center gap-4 border border-surface-container-highest">
          <div className={`w-12 h-12 ${course.color} rounded-xl flex items-center justify-center`}>
            <span className="material-symbols-outlined">{course.icon}</span>
          </div>
          <div>
            <p className="text-[10px] text-outline font-bold uppercase">{course.label}</p>
            <p className="font-bold">{course.title}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
