import Image from 'next/image'
import Link from 'next/link'

const avatarIds = [
  'AB6AXuCS_S6btPdlDUWm1WuLCmhwVwOnxPwq-CuxcU52GXkcSg74zEYBUVXibVzg2ytJUoIaTuAigzYfTXXW1MFIXQ-EXTI3uMxBq58lnuhKkmq_zBBu5aFHAWUSupERqh-96JzYWL4FCuFH6cwuTtNnoKiccCEc8a2oNLRuMyxrd3pm0hanVngELaIGJXXbC2vPScF36rWyIqLhPsQy-ty4cW4wzsjUmgmeRFGpTVq-Ieg-E53QnyE5RWA5c3c5O6SJEQ1hiP4S4v2YXqk',
  'AB6AXuDcrXYQO1ZBtRrWkwwYD2d5FMqILh8-1WOHVUAUQA5k5Tr81K8DfR7Rj1N1meI7RW9EXs-evMOcDy244zUcu08rdICc-5DgbuPPgNjgDfByVm3G0e5Xr7jcY_mS_098RC1I3Bapfa9IQvSX4bvlfmTidKKSMmQTqvdUj-xLwWVhWa26oGWMXloxFvuZskzL_1Aku9tL3Gi_NpBcky5NsRESIYcRAPd63ycz1RbY77ISxxMLFRoYvJ7lWPHZyUq_h6xCXlCh4CJklVs',
  'AB6AXuAjsLp0oSYSBCqFQFCT0zq0lsh-exUjTS47czzVhOaYswZepuwK_BvwoRI8BSNEWR_Ww3jbpIv46q8nKGkRZydLD7Hpg121FC5cnJNyz6SAhr8Vozi_MEeAuzpAEDNXurF-Qp0VtuRfM52GIZnZoKGZZIYZlA-S2Zhd6Z0FxLfl0EK1h__ahQoqVfd6w5ARB4VXJyu_LEhyibCSvXOo8m7Dyhyup_8sTkktsHsW3GM1xXTdzX8vaNQaEA8ZwN8oCAz6WqczyKlfAFo',
]

export default function HeroSection() {
  return (
    <section className="flex flex-col items-center text-center space-y-6 relative py-12">
      <div className="z-10 space-y-4">
        <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-primary-container/10 text-primary font-label-sm text-sm border border-primary-container/20">
          <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          Workshop Studio 2.0 Now Live
        </span>
        <h1 className="font-headline text-headline-xl md:text-[60px] text-on-background max-w-3xl mx-auto leading-tight tracking-tight">
          Elevate Your Digital Craft with{' '}
          <span className="text-primary">Lectern</span>
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          Practical, project-based learning for the next generation of designers and engineers. Join a community of over 50,000 professionals.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto z-10 pt-4">
        <Link href="/dashboard" className="btn-primary px-8 py-3.5 text-center">Start Learning</Link>
        <Link href="/catalog" className="btn-secondary bg-surface-container-lowest px-8 py-3.5 text-center hover:bg-surface-container-low">Browse Catalog</Link>
      </div>
      <div className="pt-8 flex items-center justify-center gap-3 text-on-surface-variant z-10">
        <div className="flex -space-x-2">
          {avatarIds.map((id) => (
            <Image
              key={id}
              src={`https://lh3.googleusercontent.com/aida-public/${id}`}
              alt=""
              width={40}
              height={40}
              className="w-10 h-10 rounded-full border-2 border-background"
            />
          ))}
        </div>
        <p className="font-medium text-sm">
          Trusted by <span className="text-on-surface font-bold">50k+ professionals</span>
        </p>
      </div>
    </section>
  )
}
