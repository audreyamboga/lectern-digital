import Image from 'next/image'

const weeklyBars = [
  { label: '1-10 Aug',  heightClass: 'h-[40%]', colorClass: 'bg-surface-container' },
  { label: '11-20 Aug', heightClass: 'h-[60%]', colorClass: 'bg-primary/20'        },
  { label: '21-30 Aug', heightClass: 'h-[90%]', colorClass: 'bg-primary'           },
]

export default function StatisticWidget() {
  return (
    <section className="bg-white rounded-[2rem] p-8 border border-surface-container-highest">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-headline font-bold">Statistic</h2>
        <span className="material-symbols-outlined text-outline">more_horiz</span>
      </div>
      <div className="flex flex-col items-center mb-10">
        <div className="relative w-32 h-32 mb-4">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100" role="img" aria-label="32% weekly learning progress">
            <circle className="text-surface-container stroke-current" cx="50" cy="50" r="42" fill="transparent" strokeWidth="8" />
            <circle className="text-primary stroke-current" cx="50" cy="50" r="42" fill="transparent" strokeWidth="8" strokeDasharray="263.89" strokeDashoffset="184.7" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTYZmGyAEJJalRoH5uOqUh8VWr6v5rTUJf0prKftdak0HbzTah5kUkSsZuY7j5DTbUTH5eHvB-z6zkkOCUxTY-j_Uuhb8zm8Lw28jKaNRWrDJkgrsZ-it5cZF4VJArpK7Tv59ckq2jswn6AnDdfguYgMCBPjoaJQFiUPwuLgZxuWkq2g8eOq-422cynMZQ4dJioh_InuAUXOmOGQWB9dkqOl1V1oFaKFCLt3ys82w2uXiWLl42jV3gmedlvqywRuGxYH5tArnBKGs"
              alt="Alex Mercer" width={80} height={80} className="w-20 h-20 rounded-full"
            />
            <div className="absolute -top-1 right-2 bg-primary text-white text-[10px] px-2 py-0.5 rounded-full font-bold">32%</div>
          </div>
        </div>
        <h3 className="font-headline text-lg font-bold">Good Morning Alex</h3>
        <p className="text-xs text-outline text-center mt-2">Continue your learning to achieve your targets for this week!</p>
      </div>
      <div className="flex items-end justify-between gap-2 h-24">
        {weeklyBars.map((bar) => (
          <div key={bar.label} className="w-full flex flex-col items-center gap-2">
            <div className={`w-full rounded-t-lg ${bar.colorClass} ${bar.heightClass}`} />
            <span className="text-[8px] text-outline font-bold">{bar.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
