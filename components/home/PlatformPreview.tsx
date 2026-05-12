import Image from 'next/image'

const features = [
  'Industry-standard project reviews',
  'Direct mentorship from senior leads',
  'Lifetime access to workshop assets',
]

export default function PlatformPreview() {
  return (
    <section className="bg-surface-container-high rounded-3xl p-8 md:p-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="font-headline text-headline-lg leading-tight">
            Master skills in a <br /> professional environment.
          </h2>
          <p className="text-body-md text-on-surface-variant">
            Our platform mimics real-world development and design workflows. Use integrated AI coaching, collaborative whiteboards, and production-grade sandboxes.
          </p>
          <ul className="space-y-3">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
                <span className="font-medium">{f}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative group">
          <div className="absolute -inset-4 bg-primary/10 blur-2xl rounded-3xl group-hover:bg-primary/20 transition-all" />
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfet204UIB2WNNh-e6jRC5ik8mxsts2UJ9ZnkA5eSNw42VFj6MvbgmMn2bIlq3JZYPxLgHrjMDsVJ-0gVTVx8pLvxy_F2Kc7IpWvqRR4XeCvc3I-gwa9YF3g6XQomfMEdzKRTwfBkVgnzdA9QEV008V7YQv-alRV3WaS_iVidAjT6tNB0o_YdXsEWtY5c80TMT5Q2V_NsAj57GXYc2ocGZjGOakUYZrSRbSRLDQR3GFh2Whho_IQtZ8XXRX7oeluOdafpOKDxXsMs"
            alt="Dashboard Preview"
            width={600}
            height={400}
            className="relative rounded-2xl shadow-2xl border border-outline-variant w-full"
          />
        </div>
      </div>
    </section>
  )
}
