import Image from 'next/image'

interface CourseCardProps {
  status: 'active' | 'new'
  statusColor: string
  category: string
  level: string
  title: string
  thumbnailSrc: string
  instructorImage: string
  instructorName: string
  progress?: number
  moduleLabel?: string
}

export default function CourseCard({
  status, statusColor, category, level, title,
  thumbnailSrc, instructorImage, instructorName, progress, moduleLabel,
}: CourseCardProps) {
  return (
    <article className="bg-white border border-outline-variant rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row">
      <div className="sm:w-2/5 aspect-video sm:aspect-auto relative overflow-hidden bg-surface-container min-h-[12rem]">
        <Image src={thumbnailSrc} alt={title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 30vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className={`bg-white/90 backdrop-blur-md text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider ${statusColor}`}>
            {status}
          </span>
        </div>
      </div>
      <div className="p-6 sm:w-3/5 flex flex-col justify-between">
        <div>
          <span className="px-2 py-1 rounded bg-secondary/10 text-secondary text-[11px] font-bold uppercase tracking-tight">
            {category} • {level}
          </span>
          <h3 className="font-headline text-[20px] leading-tight mt-3 mb-2 text-on-surface group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-center gap-2 mb-6">
            <Image src={instructorImage} alt={instructorName} width={20} height={20} className="w-5 h-5 rounded-full" />
            <p className="text-sm text-on-surface-variant">{instructorName}</p>
          </div>
        </div>
        {progress !== undefined ? (
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="font-label-sm text-primary">{progress}% Completed</span>
              <span className="font-label-sm text-on-surface-variant">{moduleLabel}</span>
            </div>
            <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full" style={{ width: `${progress}%` }} />
            </div>
          </div>
        ) : (
          <button type="button" className="w-full py-2.5 border border-primary text-primary font-label-sm rounded-xl hover:bg-primary hover:text-white transition-all">
            Start Learning
          </button>
        )}
      </div>
    </article>
  )
}
