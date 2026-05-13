import Link from 'next/link'
import SearchBar from '@/components/catalog/SearchBar'
import FilterPills from '@/components/catalog/FilterPills'
import CourseCard from '@/components/catalog/CourseCard'

export default function CatalogPage() {
  return (
    <div className="max-w-7xl mx-auto">
      <section className="mb-section-gap pt-6">
        <nav className="flex items-center gap-2 text-on-surface-variant font-label-sm mb-4">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="material-symbols-outlined text-[14px]">chevron_right</span>
          <span className="text-on-surface">Course Catalog</span>
        </nav>
        <h1 className="font-headline text-headline-xl text-on-surface mb-2">Explore Skills</h1>
        <p className="text-on-surface-variant max-w-lg mb-8">
          Master new tools and technologies with guided workshops from industry professionals.
        </p>
        <div className="flex flex-col gap-6">
          <SearchBar />
          <FilterPills />
        </div>
      </section>
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-headline text-headline-lg text-on-surface">Continue Learning</h2>
          <Link href="#" className="text-primary font-label-sm flex items-center gap-1 hover:underline">
            View All <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <CourseCard
            status="active"
            statusColor="text-primary"
            category="AI"
            level="Intermediate"
            title="Generative AI Engineering"
            thumbnailSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuAGkSB_YGvBaxeBbTA5aE7h1Cf4t05KbWCDgMjmGihvoKdqnXV17B74heIHA-3jNQp2xQBRWYwsr0Q-67F6XyQ9aj0OzwARNkT04fjWYnacK3yqp5TaWG2_HsPdtaU11BgQm0V82Yx6AFeY0woTbEHGvcS23YYDS5tlGOjZk9gMicyB5hFFCQt_POxu1kpbq57H_nDDv05PGVOTOi3Vb3XgX8C2ghP0SONxZGbNWfD9tb7MUKZdEbxe6pnyeeyjo_HAmm46uBj81zU"
            instructorImage="https://lh3.googleusercontent.com/aida-public/AB6AXuDI5Z_9SjXc1YHOibXXvkcu3uDdBtvFCPxZ3WTTTIPkDoc0Ehh_DGTM2VtvnEzLde_3aKYs-lU2UoUooxE9PA3U5Xy3RwmWEwswYM5zY1nhFim6G59zVVCDKIah7DBsWW31GvFxTAE8FUe2Q07p1f76kIM5TijwqwUklBvAtCpN2hfWCp-5t7ggZ3EH07jE8SBUxod5xuiBpJ_jVhCcfR4nHCwsgVxS8Ht3zpwJxSaPhjfFgSuXT_M5Ka94SEFbxbJUbCmR2kyN8iQ"
            instructorName="Dr. Sarah Lin"
            progress={65}
            moduleLabel="Module 4 of 6"
          />
          <CourseCard
            status="new"
            statusColor="text-secondary"
            category="Design"
            level="Advanced"
            title="Advanced Design Systems"
            thumbnailSrc="https://lh3.googleusercontent.com/aida-public/AB6AXuBPyLZEjwJGDP_a6McxVu4THMNVLp7m32TtYWNNNGRcJ4YJkvZMDcjNtop0RkFUgQxS6WXD9Hbl6fatMPnngFW0BmZ31m3p8HZvvM6SgNyVIY2JnhXC6uENwDcJc3f4lgWv42BYJI6bHleiJZDQ0GXHMZJsbLMxhhS-fa6nrpyeu8_Z4_MuIxd_urpIfc-nM716NDyL3NlJrJh-2DyDELbtu4ZKFOhMoyb1SryOEnprChzoM4Jl7bHnp2Bi3hX3mRQz-dR1a1B1OAI"
            instructorImage="https://lh3.googleusercontent.com/aida-public/AB6AXuB0PdX9Fk6NJ2Qt2tJyzhxkoYNqkSNedP-3-Uax-6t9A2Kcv6pstrQ59gfbdEjVetmNAPQySACFnDOsVhcfwDV8xtaP10dqLhjeSDEjRjOj1yHWeZ38Is5HlCuNpsDFkdxenHmi7xLEtf4QNOrd5n9SsfNri4HIBIs2hSvhoxgdACGxKrvAN5akJLzWmOjpvc_S40er1UK3kJTy-UrBm8zqyzdOz4L9ca8vBzIxbbW2BBHnVqdXRmDm2ngm_uIOWHWbNMddgDPRqds"
            instructorName="James Wilson"
          />
        </div>
      </section>
    </div>
  )
}
