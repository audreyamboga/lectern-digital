# Lectern Digital Workshop — Platform Unification Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Unify four standalone HTML design pages into a single Next.js 14 App Router platform under the Lectern Digital Workshop brand, preserving every design detail exactly as specified in CLAUDE.md.

**Architecture:** Route groups split public (top-nav) from platform (role-aware sidebar). A single `(platform)/layout.tsx` reads a `UserRole` and renders either `StudentSidebar` or `AdminSidebar` plus a shared `MobileBottomNav`. The homepage lives in `(public)` with its own glass header layout.

**Tech Stack:** Next.js 14 App Router · TypeScript · Tailwind CSS v3 · Framer Motion · Material Symbols Outlined · next/font/google (Outfit + Inter) · next/image · Vitest + React Testing Library

---

## File Map

```
app/
  layout.tsx                         root layout — fonts, Material Symbols link
  globals.css                        design tokens, bento-card, glass, btn-* classes
  (public)/
    layout.tsx                       TopNav + HomeMobileNav + Footer wrapper
    page.tsx                         Homepage
  (platform)/
    layout.tsx                       role-aware shell
    dashboard/page.tsx               Student dashboard
    catalog/page.tsx                 Course catalog
    admin/page.tsx                   Admin overview

components/
  navigation/
    TopNav.tsx
    StudentSidebar.tsx
    AdminSidebar.tsx
    MobileBottomNav.tsx
  home/
    HeroSection.tsx
    BentoGrid.tsx
    PlatformPreview.tsx
    FinalCTA.tsx
    HomeMobileNav.tsx
    HomeFooter.tsx
  dashboard/
    HeroBanner.tsx
    ProgressMetrics.tsx
    ContinueWatching.tsx
    StatisticWidget.tsx
    AICoachWidget.tsx
    RecentActivity.tsx
  catalog/
    SearchBar.tsx
    FilterPills.tsx
    CourseCard.tsx
  admin/
    MetricCard.tsx
    EngagementChart.tsx

lib/
  types.ts

next.config.ts
tailwind.config.ts
vitest.config.ts
vitest.setup.ts
```

---

## Task 1: Initialize Next.js Project

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json` (auto-generated)

- [ ] **Step 1: Scaffold project in root**

From `C:\Users\J CODE\Desktop\Lectern-Digital` run:
```
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*" --no-git
```
When prompted about existing files (`CLAUDE.md`, `docs/`, `lecternDigital/`), choose **Keep existing files**.

- [ ] **Step 2: Install additional dependencies**

```
npm install framer-motion
npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 3: Configure next.config.ts for remote images**

Replace the generated `next.config.ts` with:
```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/aida-public/**',
      },
    ],
  },
}

export default nextConfig
```

- [ ] **Step 4: Verify dev server starts**

```
npm run dev
```
Expected: server running at `http://localhost:3000` with default Next.js page.

- [ ] **Step 5: Commit**

```
git add .
git commit -m "feat: initialize Next.js 14 project with Tailwind and test tooling"
```

---

## Task 2: Design System — tailwind.config.ts + globals.css

**Files:**
- Modify: `tailwind.config.ts`
- Modify: `app/globals.css`

- [ ] **Step 1: Write failing test for design token presence**

Create `__tests__/design-system.test.ts`:
```ts
import { readFileSync } from 'fs'
import { describe, it, expect } from 'vitest'

describe('design system tokens', () => {
  it('tailwind config contains all CLAUDE.md color tokens', () => {
    const config = readFileSync('tailwind.config.ts', 'utf8')
    expect(config).toContain("'primary': '#493ee5'")
    expect(config).toContain("'secondary': '#731be5'")
    expect(config).toContain("'tertiary': '#006384'")
    expect(config).toContain("'background': '#f8f9fb'")
  })

  it('globals.css contains bento-card class', () => {
    const css = readFileSync('app/globals.css', 'utf8')
    expect(css).toContain('.bento-card')
    expect(css).toContain('.glass')
    expect(css).toContain('.btn-primary')
  })
})
```

- [ ] **Step 2: Set up Vitest config**

Create `vitest.config.ts`:
```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
})
```

Create `vitest.setup.ts`:
```ts
import '@testing-library/jest-dom'
```

Add to `package.json` scripts:
```json
"test": "vitest",
"test:run": "vitest run"
```

- [ ] **Step 3: Run test — expect FAIL**

```
npm run test:run -- __tests__/design-system.test.ts
```
Expected: FAIL — tailwind config missing color tokens.

- [ ] **Step 4: Replace tailwind.config.ts**

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary':                    '#493ee5',
        'on-primary':                 '#ffffff',
        'primary-container':          '#635bff',
        'on-primary-container':       '#fefaff',
        'inverse-primary':            '#c3c0ff',
        'primary-fixed':              '#e2dfff',
        'primary-fixed-dim':          '#c3c0ff',
        'on-primary-fixed':           '#0f0069',
        'on-primary-fixed-variant':   '#321ed2',
        'secondary':                  '#731be5',
        'on-secondary':               '#ffffff',
        'secondary-container':        '#8d42ff',
        'on-secondary-container':     '#fdf6ff',
        'secondary-fixed':            '#ebdcff',
        'secondary-fixed-dim':        '#d4bbff',
        'on-secondary-fixed':         '#270058',
        'on-secondary-fixed-variant': '#5d00c2',
        'tertiary':                   '#006384',
        'on-tertiary':                '#ffffff',
        'tertiary-container':         '#007da6',
        'on-tertiary-container':      '#f9fcff',
        'tertiary-fixed':             '#c2e8ff',
        'tertiary-fixed-dim':         '#75d1ff',
        'on-tertiary-fixed':          '#001e2b',
        'on-tertiary-fixed-variant':  '#004d67',
        'background':                 '#f8f9fb',
        'on-background':              '#191c1e',
        'surface':                    '#f8f9fb',
        'on-surface':                 '#191c1e',
        'surface-variant':            '#e1e2e4',
        'on-surface-variant':         '#464555',
        'surface-tint':               '#4c42e9',
        'surface-dim':                '#d9dadc',
        'surface-bright':             '#f8f9fb',
        'surface-container-lowest':   '#ffffff',
        'surface-container-low':      '#f2f4f6',
        'surface-container':          '#edeef0',
        'surface-container-high':     '#e7e8ea',
        'surface-container-highest':  '#e1e2e4',
        'inverse-surface':            '#2e3132',
        'inverse-on-surface':         '#f0f1f3',
        'outline':                    '#777587',
        'outline-variant':            '#c7c4d8',
        'error':                      '#ba1a1a',
        'on-error':                   '#ffffff',
        'error-container':            '#ffdad6',
        'on-error-container':         '#93000a',
        'amber':                      '#FFB020',
      },
      fontFamily: {
        headline: ['var(--font-outfit)', 'sans-serif'],
        body:     ['var(--font-inter)',  'sans-serif'],
      },
      fontSize: {
        'headline-xl':        ['48px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg':        ['32px', { lineHeight: '1.3', fontWeight: '600' }],
        'headline-lg-mobile': ['28px', { lineHeight: '1.2', fontWeight: '700' }],
        'headline-md':        ['24px', { lineHeight: '1.4', fontWeight: '600' }],
        'body-lg':            ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-md':            ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        'label-sm':           ['12px', { lineHeight: '1',   letterSpacing: '0.05em', fontWeight: '600' }],
      },
      spacing: {
        'gutter':           '1.5rem',
        'bento-gap':        '1rem',
        'card-padding':     '1.5rem',
        'section-gap':      '4rem',
        'container-margin': '2rem',
      },
      borderRadius: {
        DEFAULT: '0.25rem',
        lg:      '0.75rem',
        xl:      '1rem',
        '2xl':   '1.5rem',
        '3xl':   '2rem',
        full:    '9999px',
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 5: Replace app/globals.css**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    font-family: var(--font-inter), sans-serif;
    background-color: #f8f9fb;
    color: #191c1e;
  }
  h1, h2, h3, h4, .font-headline {
    font-family: var(--font-outfit), sans-serif;
  }
}

@layer components {
  .bento-card {
    background-color: #ffffff;
    border: 1px solid #e7e8ea;
    border-radius: 1.5rem;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }
  .bento-card:hover {
    border-color: #635bff;
    box-shadow: 0 4px 20px rgba(99, 91, 255, 0.08);
  }

  .glass {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(225, 226, 228, 0.5);
  }

  .glass-header {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(225, 226, 228, 0.5);
  }

  .btn-primary {
    background-color: #493ee5;
    color: #ffffff;
    border-radius: 0.75rem;
    font-weight: 600;
    box-shadow: 0 4px 14px rgba(73, 62, 229, 0.25);
    transition: transform 0.15s ease, opacity 0.15s ease;
  }
  .btn-primary:hover  { transform: scale(1.02); }
  .btn-primary:active { transform: scale(0.98); }

  .btn-secondary {
    background: transparent;
    border: 1px solid #493ee5;
    color: #493ee5;
    border-radius: 0.75rem;
    font-weight: 600;
    transition: transform 0.15s ease, background-color 0.15s ease;
  }
  .btn-secondary:hover { transform: scale(1.02); }

  .soft-elevation {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
  }

  .spark-bar {
    width: 4px;
    background-color: #635bff;
    border-radius: 1px;
  }
}

@layer utilities {
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
}
```

- [ ] **Step 6: Run test — expect PASS**

```
npm run test:run -- __tests__/design-system.test.ts
```
Expected: PASS (2 tests).

- [ ] **Step 7: Commit**

```
git add tailwind.config.ts app/globals.css vitest.config.ts vitest.setup.ts __tests__/design-system.test.ts package.json
git commit -m "feat: add unified design system tokens, globals, and Vitest setup"
```

---

## Task 3: Shared Types + Root Layout

**Files:**
- Create: `lib/types.ts`
- Modify: `app/layout.tsx`

- [ ] **Step 1: Create lib/types.ts**

```ts
export type UserRole = 'student' | 'admin'

export interface NavItem {
  label: string
  href: string
  icon: string
  activeIcon?: string
}

export interface Course {
  id: string
  title: string
  category: string
  level: string
  instructor: string
  instructorImage: string
  thumbnailUrl: string
  progress?: number
  totalLessons: number
  completedLessons: number
  status?: 'active' | 'new'
}

export interface SparkBar {
  height: string
  color?: string
}

export interface MetricCardData {
  icon: string
  iconBg: string
  iconColor: string
  badgeText: string
  badgeStyle: string
  label: string
  value: string
  sparkBars: SparkBar[]
  showTrendIcon?: boolean
}
```

- [ ] **Step 2: Replace app/layout.tsx**

```tsx
import type { Metadata } from 'next'
import { Outfit, Inter } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['400', '600', '700', '800'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Lectern Digital Workshop',
  description: 'Premium workshop studio for the next generation of digital professionals.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className={`${outfit.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 3: Write test**

Create `__tests__/layout.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/font/google', () => ({
  Outfit: () => ({ variable: '--font-outfit', className: 'outfit' }),
  Inter:  () => ({ variable: '--font-inter',  className: 'inter'  }),
}))

describe('RootLayout', () => {
  it('applies font variables to body', async () => {
    const { default: RootLayout } = await import('@/app/layout')
    const { container } = render(
      <RootLayout><div data-testid="child">test</div></RootLayout>
    )
    expect(screen.getByTestId('child')).toBeInTheDocument()
  })
})
```

- [ ] **Step 4: Run test**

```
npm run test:run -- __tests__/layout.test.tsx
```
Expected: PASS.

- [ ] **Step 5: Commit**

```
git add lib/types.ts app/layout.tsx __tests__/layout.test.tsx
git commit -m "feat: add shared types and root layout with Outfit/Inter fonts"
```

---

## Task 4: TopNav + Public Layout

**Files:**
- Create: `components/navigation/TopNav.tsx`
- Create: `components/home/HomeMobileNav.tsx`
- Create: `components/home/HomeFooter.tsx`
- Create: `app/(public)/layout.tsx`

- [ ] **Step 1: Write failing test**

Create `__tests__/components/TopNav.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ href, children, ...props }: any) => <a href={href} {...props}>{children}</a>,
}))
vi.mock('next/image', () => ({
  default: ({ src, alt, ...props }: any) => <img src={src} alt={alt} {...props} />,
}))

describe('TopNav', () => {
  it('renders Lectern brand name', async () => {
    const { default: TopNav } = await import('@/components/navigation/TopNav')
    render(<TopNav />)
    expect(screen.getByText('Lectern')).toBeInTheDocument()
  })

  it('renders nav links', async () => {
    const { default: TopNav } = await import('@/components/navigation/TopNav')
    render(<TopNav />)
    expect(screen.getByText('Courses')).toBeInTheDocument()
    expect(screen.getByText('Workshops')).toBeInTheDocument()
  })

  it('renders menu_book icon — no emoji', async () => {
    const { default: TopNav } = await import('@/components/navigation/TopNav')
    const { container } = render(<TopNav />)
    expect(container.textContent).toContain('menu_book')
    expect(container.textContent).not.toMatch(/[\u{1F300}-\u{1FAFF}]/u)
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```
npm run test:run -- __tests__/components/TopNav.test.tsx
```
Expected: FAIL — module not found.

- [ ] **Step 3: Create components/navigation/TopNav.tsx**

```tsx
import Link from 'next/link'
import Image from 'next/image'

export default function TopNav() {
  return (
    <header className="fixed top-0 w-full z-50 glass-header flex justify-between items-center h-16 px-6 md:px-10">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-primary-container rounded-lg flex items-center justify-center">
          <span className="material-symbols-outlined text-on-primary-container text-xl">menu_book</span>
        </div>
        <div className="font-headline text-xl font-bold tracking-tight text-on-background">Lectern</div>
      </div>
      <nav className="hidden md:flex items-center gap-8 text-body-md font-medium text-on-surface-variant">
        <Link href="#" className="hover:text-primary transition-colors">Courses</Link>
        <Link href="#" className="hover:text-primary transition-colors">Workshops</Link>
        <Link href="#" className="hover:text-primary transition-colors">Mentors</Link>
        <Link href="#" className="hover:text-primary transition-colors">About</Link>
      </nav>
      <div className="flex items-center gap-4">
        <button className="hidden md:block px-4 py-2 text-body-md font-semibold text-primary">Login</button>
        <button className="hover:opacity-80 transition-opacity w-8 h-8 rounded-full overflow-hidden border border-outline-variant">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCumHStIMS3UTiDI0rtMzIy-Vlv2XbdNEaYPfIbPeehWPrN1ApvVOeZfT-4JRbCktIKU0gqsiBFfudJHOWqrxkGxxtMgIaKWmqNBeDIgxLS1yG5pEYozLR1K0pjo344SD9efALVCYH0iUnseuCXdv8Abk4jpMS4PyqJb6NknTmFGiSYQvVNX42hINNi5aOrg8NkJDlVqTH219b5VsX2VWpr3_nzh7Fs3XRzhnMZTSbYKsX0gCIwh3LL3zsaaGK0jTLyfZQvIEN7TzA"
            alt="User profile photo"
            width={32}
            height={32}
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </header>
  )
}
```

- [ ] **Step 4: Create components/home/HomeMobileNav.tsx**

```tsx
import Link from 'next/link'

const tabs = [
  { label: 'Home',     href: '/',  icon: 'home',   active: true  },
  { label: 'Explore',  href: '#',  icon: 'search',  active: false },
  { label: 'My Class', href: '#',  icon: 'school',  active: false },
  { label: 'Profile',  href: '#',  icon: 'person',  active: false },
]

export default function HomeMobileNav() {
  return (
    <nav className="fixed bottom-0 w-full z-50 bg-surface/90 backdrop-blur-xl border-t border-outline-variant md:hidden">
      <ul className="flex justify-around items-center h-20 pb-4">
        {tabs.map((tab) => (
          <li key={tab.label}>
            <Link
              href={tab.href}
              className={`flex flex-col items-center justify-center ${tab.active ? 'text-primary' : 'text-on-surface-variant'}`}
            >
              <span
                className="material-symbols-outlined"
                style={tab.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {tab.icon}
              </span>
              <span className="text-[10px] font-bold uppercase mt-1">{tab.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
```

- [ ] **Step 5: Create components/home/HomeFooter.tsx**

```tsx
import Link from 'next/link'

export default function HomeFooter() {
  return (
    <footer className="hidden md:block py-16 border-t border-outline-variant bg-surface-container-low mt-20">
      <div className="max-w-7xl mx-auto px-10 flex justify-between items-start">
        <div className="space-y-4">
          <div className="font-headline text-xl font-bold tracking-tight">Lectern</div>
          <p className="text-sm text-on-surface-variant max-w-xs">
            Premium workshop studio for the next generation of digital professionals.
          </p>
        </div>
        <div className="flex gap-16">
          <div className="space-y-4">
            <h5 className="font-bold text-sm uppercase text-on-surface-variant">Platform</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary">Courses</Link></li>
              <li><Link href="#" className="hover:text-primary">Workshops</Link></li>
              <li><Link href="#" className="hover:text-primary">Enterprise</Link></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h5 className="font-bold text-sm uppercase text-on-surface-variant">Company</h5>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary">About</Link></li>
              <li><Link href="#" className="hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary">Privacy</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-10 pt-12 mt-12 border-t border-outline-variant/30 text-xs text-on-surface-variant text-center">
        © 2024 Lectern Digital Workshop. All rights reserved.
      </div>
    </footer>
  )
}
```

- [ ] **Step 6: Create app/(public)/layout.tsx**

```tsx
import TopNav from '@/components/navigation/TopNav'
import HomeMobileNav from '@/components/home/HomeMobileNav'
import HomeFooter from '@/components/home/HomeFooter'

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopNav />
      <div className="pt-16 pb-24 md:pb-0">{children}</div>
      <HomeFooter />
      <HomeMobileNav />
    </>
  )
}
```

- [ ] **Step 7: Run test — expect PASS**

```
npm run test:run -- __tests__/components/TopNav.test.tsx
```
Expected: PASS (3 tests).

- [ ] **Step 8: Commit**

```
git add components/navigation/TopNav.tsx components/home/HomeMobileNav.tsx components/home/HomeFooter.tsx app/(public)/layout.tsx __tests__/components/TopNav.test.tsx
git commit -m "feat: add TopNav, HomeMobileNav, HomeFooter and public layout"
```

---

## Task 5: StudentSidebar

**Files:**
- Create: `components/navigation/StudentSidebar.tsx`

- [ ] **Step 1: Write failing test**

Create `__tests__/components/StudentSidebar.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/navigation', () => ({ usePathname: () => '/dashboard' }))
vi.mock('next/link', () => ({
  default: ({ href, children, ...p }: any) => <a href={href} {...p}>{children}</a>,
}))
vi.mock('next/image', () => ({
  default: ({ src, alt, ...p }: any) => <img src={src} alt={alt} {...p} />,
}))

describe('StudentSidebar', () => {
  it('renders Lectern brand', async () => {
    const { default: StudentSidebar } = await import('@/components/navigation/StudentSidebar')
    render(<StudentSidebar />)
    expect(screen.getByText('Lectern')).toBeInTheDocument()
  })

  it('renders all nav items', async () => {
    const { default: StudentSidebar } = await import('@/components/navigation/StudentSidebar')
    render(<StudentSidebar />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
    expect(screen.getByText('Course Catalog')).toBeInTheDocument()
    expect(screen.getByText('Certificates')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
    expect(screen.getByText('Logout')).toBeInTheDocument()
  })

  it('active item uses dashboard icon when on /dashboard', async () => {
    const { default: StudentSidebar } = await import('@/components/navigation/StudentSidebar')
    const { container } = render(<StudentSidebar />)
    expect(container.textContent).toContain('dashboard')
    expect(container.textContent).toContain('explore')
    expect(container.textContent).not.toMatch(/[\u{1F300}-\u{1FAFF}]/u)
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```
npm run test:run -- __tests__/components/StudentSidebar.test.tsx
```
Expected: FAIL.

- [ ] **Step 3: Create components/navigation/StudentSidebar.tsx**

```tsx
'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navItems = [
  { label: 'Dashboard',     href: '/dashboard', icon: 'dashboard'          },
  { label: 'Course Catalog', href: '/catalog',   icon: 'explore'            },
  { label: 'Certificates',  href: '#',           icon: 'workspace_premium'  },
]

export default function StudentSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden lg:flex flex-col w-64 fixed inset-y-0 left-0 bg-white border-r border-surface-container-highest z-50">
      <div className="p-8 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-container rounded-xl flex items-center justify-center text-white">
          <span className="material-symbols-outlined">menu_book</span>
        </div>
        <span className="font-headline text-2xl font-bold text-on-background">Lectern</span>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        <p className="px-4 text-[10px] font-bold uppercase tracking-wider text-outline mb-2">Overview</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-semibold ${
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-outline hover:bg-surface-container-low'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              {item.label}
            </Link>
          )
        })}

        <p className="px-4 text-[10px] font-bold uppercase tracking-wider text-outline mb-2 mt-8">Settings</p>
        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-outline hover:bg-surface-container-low rounded-xl transition-colors">
          <span className="material-symbols-outlined">settings</span>
          Settings
        </Link>
        <Link href="#" className="flex items-center gap-3 px-4 py-3 text-error hover:bg-error/5 rounded-xl transition-colors">
          <span className="material-symbols-outlined">logout</span>
          Logout
        </Link>
      </nav>

      <div className="p-6 border-t border-surface-container-highest">
        <div className="flex items-center gap-3">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHRSQKqUHAFq-XlXoULUzIAP6uMuxZ3y2mFCRI2R3euC4gXMQqX71jdFS3CV7Gh-4KgHPWDFTv6HRSYBOsy1D5ItENejK5cTO4npyOM3SYvLUmIhzZwV5NYiGNaXBqZKhOHzr2f2x8yllbbOpwRIaBDFREPuBt39HVVcZT-1m_IW1E-miJoLgUc6OXm4UitN3IDQ3t-TnBXtsPk4f6fWoSoWPisiCEzpcL_sTUPBw_CVWmaHN-7RkOUFuxdoQVl5tLYHA_lEKnedc"
            alt="Alex Mercer"
            width={40}
            height={40}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="overflow-hidden">
            <p className="text-sm font-bold truncate">Alex Mercer</p>
            <p className="text-[10px] text-outline">Advanced Student</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
```

- [ ] **Step 4: Run test — expect PASS**

```
npm run test:run -- __tests__/components/StudentSidebar.test.tsx
```
Expected: PASS (3 tests).

- [ ] **Step 5: Commit**

```
git add components/navigation/StudentSidebar.tsx __tests__/components/StudentSidebar.test.tsx
git commit -m "feat: add StudentSidebar with role-aware active state"
```

---

## Task 6: AdminSidebar + MobileBottomNav + Platform Layout

**Files:**
- Create: `components/navigation/AdminSidebar.tsx`
- Create: `components/navigation/MobileBottomNav.tsx`
- Create: `app/(platform)/layout.tsx`

- [ ] **Step 1: Write failing tests**

Create `__tests__/components/AdminSidebar.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/navigation', () => ({ usePathname: () => '/admin' }))
vi.mock('next/link', () => ({
  default: ({ href, children, ...p }: any) => <a href={href} {...p}>{children}</a>,
}))
vi.mock('next/image', () => ({
  default: ({ src, alt, ...p }: any) => <img src={src} alt={alt} {...p} />,
}))

describe('AdminSidebar', () => {
  it('renders all admin nav items', async () => {
    const { default: AdminSidebar } = await import('@/components/navigation/AdminSidebar')
    render(<AdminSidebar />)
    expect(screen.getByText('Overview')).toBeInTheDocument()
    expect(screen.getByText('Attendees')).toBeInTheDocument()
    expect(screen.getByText('Workshop Assets')).toBeInTheDocument()
    expect(screen.getByText('Analytics')).toBeInTheDocument()
  })

  it('contains monitoring and inventory_2 icons', async () => {
    const { default: AdminSidebar } = await import('@/components/navigation/AdminSidebar')
    const { container } = render(<AdminSidebar />)
    expect(container.textContent).toContain('monitoring')
    expect(container.textContent).toContain('inventory_2')
  })
})
```

Create `__tests__/components/MobileBottomNav.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/navigation', () => ({ usePathname: () => '/dashboard' }))
vi.mock('next/link', () => ({
  default: ({ href, children, ...p }: any) => <a href={href} {...p}>{children}</a>,
}))

describe('MobileBottomNav', () => {
  it('renders student tabs when role is student', async () => {
    const { default: MobileBottomNav } = await import('@/components/navigation/MobileBottomNav')
    render(<MobileBottomNav role="student" />)
    expect(screen.getByText('Dash')).toBeInTheDocument()
    expect(screen.getByText('Coach')).toBeInTheDocument()
  })

  it('renders admin tabs when role is admin', async () => {
    const { default: MobileBottomNav } = await import('@/components/navigation/MobileBottomNav')
    render(<MobileBottomNav role="admin" />)
    expect(screen.getByText('Overview')).toBeInTheDocument()
    expect(screen.getByText('Attendees')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```
npm run test:run -- __tests__/components/AdminSidebar.test.tsx __tests__/components/MobileBottomNav.test.tsx
```

- [ ] **Step 3: Create components/navigation/AdminSidebar.tsx**

```tsx
'use client'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const navItems = [
  { label: 'Overview',         href: '/admin', icon: 'dashboard'   },
  { label: 'Attendees',        href: '#',      icon: 'groups'      },
  { label: 'Workshop Assets',  href: '#',      icon: 'inventory_2' },
  { label: 'Analytics',        href: '#',      icon: 'monitoring'  },
]

export default function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex flex-col p-6 gap-2 bg-surface-container-low h-full w-80 fixed inset-y-0 left-0 z-[60] border-r border-outline-variant">
      <div className="flex items-center gap-4 p-4 mb-8">
        <div className="h-12 w-12 rounded-lg overflow-hidden border-2 border-primary-container">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDh3tLQXdSDq4QVdDSANZphuYYwXgDa00hUHStZwLdsJtJ6nylTe5PeMAwQDFF3v61p2wkwu7FIsdkYjWfFHw8DysqOEGXsAFWo3OGGMpP-F4eLbbLcxP2eKFISEJ5Ru5P5o8YgsTLVHrvNjdaDVxnOIy56Dics4WdCGoUewrVxCIviOYsstVrW0LDrw5d-Ro74NTMi5jiHYl0BCNcx3z0_m5XMITfCJ6_L0QG8e15JvHHrGGZDuBqpkojO9C_awQjEYr47BlFyP1M"
            alt="Instructor Portrait"
            width={48}
            height={48}
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <h2 className="font-headline text-on-background text-lg leading-tight">Alex Mercer</h2>
          <p className="text-[11px] text-on-surface-variant">Workshop Lead</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isActive
                  ? 'bg-primary text-white font-semibold soft-elevation'
                  : 'text-on-surface-variant hover:text-primary hover:bg-white'
              }`}
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          )
        })}
        <div className="mt-auto pt-8">
          <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-on-surface-variant hover:text-primary transition-all">
            <span className="material-symbols-outlined text-xl">settings</span>
            <span>Settings</span>
          </Link>
        </div>
      </nav>
    </aside>
  )
}
```

- [ ] **Step 4: Create components/navigation/MobileBottomNav.tsx**

```tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { UserRole } from '@/lib/types'

const studentTabs = [
  { label: 'Dash',    href: '/dashboard', icon: 'dashboard' },
  { label: 'Lessons', href: '#',          icon: 'book'      },
  { label: 'Coach',   href: '#',          icon: 'smart_toy' },
  { label: 'Profile', href: '#',          icon: 'person'    },
]

const adminTabs = [
  { label: 'Overview',   href: '/admin', icon: 'dashboard'   },
  { label: 'Attendees',  href: '#',      icon: 'groups'      },
  { label: 'Analytics',  href: '#',      icon: 'monitoring'  },
  { label: 'Assets',     href: '#',      icon: 'inventory_2' },
  { label: 'Profile',    href: '#',      icon: 'person'      },
]

export default function MobileBottomNav({ role }: { role: UserRole }) {
  const pathname = usePathname()
  const tabs = role === 'admin' ? adminTabs : studentTabs

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 border-t border-outline-variant flex justify-around items-center h-20 pb-4 px-2 z-50 backdrop-blur-md shadow-lg">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href
        return (
          <Link
            key={tab.label}
            href={tab.href}
            className={`flex flex-col items-center p-2 ${isActive ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
          >
            <span
              className="material-symbols-outlined"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {tab.icon}
            </span>
            <span className="text-[10px] font-bold">{tab.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
```

- [ ] **Step 5: Create app/(platform)/layout.tsx**

```tsx
import StudentSidebar from '@/components/navigation/StudentSidebar'
import AdminSidebar from '@/components/navigation/AdminSidebar'
import MobileBottomNav from '@/components/navigation/MobileBottomNav'
import type { UserRole } from '@/lib/types'

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
  // Hardcoded until Supabase auth is added — replace with: await supabase.auth.getUser()
  const role: UserRole = 'student'
  const mainMargin = role === 'admin' ? 'lg:ml-80' : 'lg:ml-64'

  return (
    <div className="flex min-h-screen bg-background text-on-background antialiased">
      {role === 'admin' ? <AdminSidebar /> : <StudentSidebar />}
      <main className={`flex-1 ${mainMargin} p-6 lg:p-10 max-w-[1600px] pb-24 lg:pb-10`}>
        {children}
      </main>
      <MobileBottomNav role={role} />
    </div>
  )
}
```

- [ ] **Step 6: Run tests — expect PASS**

```
npm run test:run -- __tests__/components/AdminSidebar.test.tsx __tests__/components/MobileBottomNav.test.tsx
```
Expected: PASS (4 tests total).

- [ ] **Step 7: Commit**

```
git add components/navigation/AdminSidebar.tsx components/navigation/MobileBottomNav.tsx app/(platform)/layout.tsx __tests__/components/AdminSidebar.test.tsx __tests__/components/MobileBottomNav.test.tsx
git commit -m "feat: add AdminSidebar, MobileBottomNav, and platform shell layout"
```

---

## Task 7: Homepage Components

**Files:**
- Create: `components/home/HeroSection.tsx`
- Create: `components/home/BentoGrid.tsx`
- Create: `components/home/PlatformPreview.tsx`
- Create: `components/home/FinalCTA.tsx`
- Create: `app/(public)/page.tsx`

- [ ] **Step 1: Write failing test**

Create `__tests__/pages/homepage.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/link', () => ({
  default: ({ href, children, ...p }: any) => <a href={href} {...p}>{children}</a>,
}))
vi.mock('next/image', () => ({
  default: ({ src, alt, ...p }: any) => <img src={src} alt={alt} {...p} />,
}))

describe('Homepage', () => {
  it('renders hero headline', async () => {
    const { default: Page } = await import('@/app/(public)/page')
    render(<Page />)
    expect(screen.getByText(/Elevate Your Digital Craft/i)).toBeInTheDocument()
  })

  it('renders Explore Workshops section', async () => {
    const { default: Page } = await import('@/app/(public)/page')
    render(<Page />)
    expect(screen.getByText('Explore Workshops')).toBeInTheDocument()
  })

  it('renders Ready to level up CTA', async () => {
    const { default: Page } = await import('@/app/(public)/page')
    render(<Page />)
    expect(screen.getByText(/Ready to level up/i)).toBeInTheDocument()
    expect(screen.getByText('Secure Your Spot')).toBeInTheDocument()
  })

  it('contains no emoji characters', async () => {
    const { default: Page } = await import('@/app/(public)/page')
    const { container } = render(<Page />)
    expect(container.textContent).not.toMatch(/[\u{1F300}-\u{1FAFF}]/u)
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```
npm run test:run -- __tests__/pages/homepage.test.tsx
```

- [ ] **Step 3: Create components/home/HeroSection.tsx**

```tsx
import Image from 'next/image'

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
        <button className="btn-primary px-8 py-3.5">Start Learning</button>
        <button className="btn-secondary bg-surface-container-lowest px-8 py-3.5 hover:bg-surface-container-low">Browse Catalog</button>
      </div>
      <div className="pt-8 flex items-center justify-center gap-3 text-on-surface-variant z-10">
        <div className="flex -space-x-2">
          {avatarIds.map((id, i) => (
            <Image
              key={i}
              src={`https://lh3.googleusercontent.com/aida-public/${id}`}
              alt="Student"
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
```

- [ ] **Step 4: Create components/home/BentoGrid.tsx**

```tsx
const categories = [
  { icon: 'terminal',     title: 'Systems Engineering', desc: 'High-performance Rust & Go architectures.',  color: 'bg-tertiary-container/10 text-tertiary'   },
  { icon: 'psychology',   title: 'Applied AI',           desc: 'Building production-ready LLM agents.',      color: 'bg-primary-container/10 text-primary'     },
  { icon: 'architecture', title: 'Frontend Mastery',     desc: 'Advanced React & Design Systems.',           color: 'bg-secondary-container/10 text-secondary' },
]

export default function BentoGrid() {
  return (
    <section className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div className="max-w-xl">
          <h2 className="font-headline text-headline-lg text-on-background">Explore Workshops</h2>
          <p className="font-body text-body-md text-on-surface-variant mt-2">
            Specialized tracks designed to bridge the gap between theory and industry application.
          </p>
        </div>
        <a href="#" className="text-primary font-semibold flex items-center gap-1 group">
          View all categories
          <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-bento-gap">
        {/* Featured large card */}
        <div className="bento-card md:col-span-8 p-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-[9rem]">rocket_launch</span>
          </div>
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <span className="bg-secondary-container/10 text-secondary px-3 py-1 rounded-full font-label-sm text-xs mb-6 inline-block">
                MOST POPULAR
              </span>
              <h3 className="font-headline text-headline-lg text-on-background mb-4">Applied Product Design</h3>
              <p className="font-body text-body-md text-on-surface-variant max-w-md">
                Master the end-to-end design process from discovery to high-fidelity handoff in modern production environments.
              </p>
            </div>
            <div className="mt-12 flex items-center gap-6">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">groups</span>
                <span className="text-sm font-medium">4.2k Enrolled</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">schedule</span>
                <span className="text-sm font-medium">12 Weeks</span>
              </div>
            </div>
          </div>
        </div>
        {/* Stats card */}
        <div className="bento-card md:col-span-4 p-8 bg-surface-container-low flex flex-col justify-center items-center text-center">
          <div className="w-24 h-24 rounded-full border-4 border-primary/20 flex items-center justify-center mb-6 relative">
            <span className="font-headline text-headline-lg text-primary">98%</span>
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle className="text-primary" cx="48" cy="48" r="44" fill="transparent" stroke="currentColor" strokeWidth="4" strokeDasharray="276" strokeDashoffset="20" />
            </svg>
          </div>
          <h4 className="font-headline text-xl text-on-surface mb-2">Success Rate</h4>
          <p className="font-body text-body-md text-on-surface-variant">Completion rate among our active workshop participants.</p>
        </div>
        {/* Category cards */}
        {categories.map((cat) => (
          <div key={cat.title} className="bento-card md:col-span-4 p-6 flex flex-col items-start gap-4">
            <div className={`w-12 h-12 rounded-xl ${cat.color} flex items-center justify-center`}>
              <span className="material-symbols-outlined">{cat.icon}</span>
            </div>
            <div>
              <h4 className="font-headline text-lg font-bold">{cat.title}</h4>
              <p className="text-sm text-on-surface-variant mt-1">{cat.desc}</p>
            </div>
            <button className="mt-auto text-primary font-bold text-sm">Explore path</button>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 5: Create components/home/PlatformPreview.tsx**

```tsx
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
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfet204UIB2WNNh-e6jRC5ik8mxsts2UJ9ZnkA5eSNw42VFj6MvbgmMn2bIlq3JZYPxLgHrjMDsVJ-0gVTVx8pLvxy_F2Kc7IpWvqRR4XeCvc3I-gwa9YF3g6XQomfMEdzKRTwfBkVgnzdA9QEV008V7YQv-alRV3WaS_iVidAjT6tNB0o_YdXsEWtY5c80TMT5Q2V_NsAj57GXYc2ocGZjGOakUYZrSRbSRLDQR3GFn2Whho_IQtZ8XXRX7oeluOdafpOKDxXsMs"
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
```

- [ ] **Step 6: Create components/home/FinalCTA.tsx**

```tsx
export default function FinalCTA() {
  return (
    <section className="py-20 text-center space-y-8">
      <h2 className="font-headline text-headline-lg md:text-5xl">Ready to level up?</h2>
      <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">
        Join the next cohort starting in 14 days. Limited seats available for personalized mentorship tracks.
      </p>
      <button className="bg-on-background text-background font-bold px-10 py-4 rounded-2xl hover:bg-on-background/90 transition-all shadow-xl hover:scale-[1.02] active:scale-[0.98]">
        Secure Your Spot
      </button>
    </section>
  )
}
```

- [ ] **Step 7: Create app/(public)/page.tsx**

```tsx
import HeroSection from '@/components/home/HeroSection'
import BentoGrid from '@/components/home/BentoGrid'
import PlatformPreview from '@/components/home/PlatformPreview'
import FinalCTA from '@/components/home/FinalCTA'

export default function HomePage() {
  return (
    <main className="w-full max-w-7xl mx-auto px-6 md:px-10 space-y-section-gap pt-12">
      <HeroSection />
      <BentoGrid />
      <PlatformPreview />
      <FinalCTA />
    </main>
  )
}
```

- [ ] **Step 8: Run tests — expect PASS**

```
npm run test:run -- __tests__/pages/homepage.test.tsx
```
Expected: PASS (4 tests).

- [ ] **Step 9: Verify in browser**

```
npm run dev
```
Open `http://localhost:3000` — confirm homepage matches `lecternDigital/.../lectern_workshop_home/workshopImage.png`.

- [ ] **Step 10: Commit**

```
git add components/home/ app/(public)/page.tsx __tests__/pages/homepage.test.tsx
git commit -m "feat: add homepage components (hero, bento grid, platform preview, CTA)"
```

---

## Task 8: Student Dashboard

**Files:**
- Create: `components/dashboard/HeroBanner.tsx`
- Create: `components/dashboard/ProgressMetrics.tsx`
- Create: `components/dashboard/ContinueWatching.tsx`
- Create: `components/dashboard/StatisticWidget.tsx`
- Create: `components/dashboard/AICoachWidget.tsx`
- Create: `components/dashboard/RecentActivity.tsx`
- Create: `app/(platform)/dashboard/page.tsx`

- [ ] **Step 1: Write failing test**

Create `__tests__/pages/dashboard.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/image', () => ({
  default: ({ src, alt, ...p }: any) => <img src={src} alt={alt} {...p} />,
}))

describe('Dashboard page', () => {
  it('renders morning greeting', async () => {
    const { default: Page } = await import('@/app/(platform)/dashboard/page')
    render(<Page />)
    expect(screen.getByText(/Good morning, Alex/i)).toBeInTheDocument()
  })

  it('renders Continue Watching section', async () => {
    const { default: Page } = await import('@/app/(platform)/dashboard/page')
    render(<Page />)
    expect(screen.getByText('Continue Watching')).toBeInTheDocument()
  })

  it('renders Lectern Coach — not Lumina', async () => {
    const { default: Page } = await import('@/app/(platform)/dashboard/page')
    render(<Page />)
    expect(screen.getByText('Lectern Coach')).toBeInTheDocument()
    expect(screen.queryByText(/Lumina/i)).not.toBeInTheDocument()
  })

  it('renders Recent Activity section', async () => {
    const { default: Page } = await import('@/app/(platform)/dashboard/page')
    render(<Page />)
    expect(screen.getByText('Recent Activity')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```
npm run test:run -- __tests__/pages/dashboard.test.tsx
```

- [ ] **Step 3: Create components/dashboard/HeroBanner.tsx**

```tsx
export default function HeroBanner() {
  return (
    <section className="relative bg-primary-container rounded-[2rem] p-8 lg:p-12 overflow-hidden text-white">
      <div className="relative z-10 max-w-lg">
        <p className="text-sm font-semibold opacity-80 mb-2 uppercase tracking-widest">Online Course</p>
        <h1 className="font-headline text-4xl lg:text-5xl font-extrabold leading-tight mb-6">
          Good morning, Alex. <br />
          <span className="opacity-80 font-normal">Sharpen Your Skills with Professional Courses</span>
        </h1>
        <button className="bg-white text-on-background px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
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
```

- [ ] **Step 4: Create components/dashboard/ProgressMetrics.tsx**

```tsx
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
```

- [ ] **Step 5: Create components/dashboard/ContinueWatching.tsx**

```tsx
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
          <button className="w-10 h-10 rounded-full bg-white border border-surface-container-highest flex items-center justify-center text-outline hover:text-on-surface">
            <span className="material-symbols-outlined">chevron_left</span>
          </button>
          <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary-container">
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
                  className="material-symbols-outlined text-sm"
                  style={course.favorited ? { fontVariationSettings: "'FILL' 1", color: '#493ee5' } : undefined}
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
                <button className="text-primary font-bold text-sm">Resume</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 6: Create components/dashboard/StatisticWidget.tsx**

```tsx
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
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle className="text-surface-container stroke-current" cx="50" cy="50" r="42" fill="transparent" strokeWidth="8" />
            <circle className="text-primary stroke-current" cx="50" cy="50" r="42" fill="transparent" strokeWidth="8" strokeDasharray="263.89" strokeDashoffset="184.7" strokeLinecap="round" />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTYZmGyAEJJalRoH5uOqUh8VWr6v5rTUJf0prKftdak0HbzTah5kUkSsZuY7j5DTbUTH5eHvB-z6zkkOCUxTY-j_Uuhb8zm8Lw28jKaNRWrDJkgrsZ-it5cZF4VJArpK7Tv59ckq2jswn6AnDdfguYgMCBPjoaJQFiUPwuLgZxuWkq2g8eOq-422cynMZQ4dJioh_InuAUXOmOGQWB9dkqOl1V1oFaKFCLt3ys82w2uXiWLl42jV3gmedlvqywRuGxYH5tArnBKGs"
              alt="User Avatar" width={80} height={80} className="w-20 h-20 rounded-full"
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
```

- [ ] **Step 7: Create components/dashboard/AICoachWidget.tsx**

```tsx
export default function AICoachWidget() {
  return (
    <section className="bg-primary/5 rounded-[2rem] p-8 border border-primary/10 relative overflow-hidden group">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center">
          <span className="material-symbols-outlined">smart_toy</span>
        </div>
        <div>
          <h3 className="font-headline font-bold text-on-background">Lectern Coach</h3>
          <p className="text-[10px] text-primary font-bold uppercase">Online Now</p>
        </div>
      </div>
      <div className="bg-white p-4 rounded-2xl rounded-tl-none text-sm text-on-surface-variant leading-relaxed shadow-sm mb-6 border border-surface-container-highest">
        "Hi Alex! I noticed you struggled slightly with Graph Theory. Want to review concepts before the next module?"
      </div>
      <div className="relative">
        <input
          type="text"
          placeholder="Ask Lectern Coach anything..."
          className="w-full bg-white border-none rounded-xl py-3 px-4 text-sm focus:ring-2 focus:ring-primary shadow-sm placeholder:text-outline"
        />
        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-primary">
          <span className="material-symbols-outlined text-sm">send</span>
        </button>
      </div>
      <div className="absolute -bottom-4 -right-4 text-primary/5 group-hover:scale-110 transition-transform duration-500">
        <span className="material-symbols-outlined text-[120px]">psychology</span>
      </div>
    </section>
  )
}
```

- [ ] **Step 8: Create components/dashboard/RecentActivity.tsx**

```tsx
const activities = [
  { primary: true,  title: 'Assignment Submitted', desc: 'Graph Theory Problem Set 3',   time: '10:30 AM'  },
  { primary: false, title: 'Chapter Completed',    desc: 'Neural Networks: Foundations', time: 'Yesterday' },
]

export default function RecentActivity() {
  return (
    <section className="bg-white rounded-[2rem] p-8 border border-surface-container-highest">
      <h2 className="font-headline font-bold mb-6">Recent Activity</h2>
      <div className="space-y-6">
        {activities.map((a, i) => (
          <div key={i} className="flex gap-4">
            <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${a.primary ? 'bg-primary ring-4 ring-primary/10' : 'bg-surface-container'}`} />
            <div>
              <p className="text-xs font-bold">{a.title}</p>
              <p className="text-xs text-outline mt-1">{a.desc}</p>
              <p className="text-[10px] text-outline mt-1">{a.time}</p>
            </div>
          </div>
        ))}
      </div>
      <button className="w-full mt-8 py-3 bg-surface-container text-on-surface font-bold text-xs rounded-xl hover:bg-surface-container-highest transition-colors">
        See All Activity
      </button>
    </section>
  )
}
```

- [ ] **Step 9: Create app/(platform)/dashboard/page.tsx**

```tsx
import HeroBanner from '@/components/dashboard/HeroBanner'
import ProgressMetrics from '@/components/dashboard/ProgressMetrics'
import ContinueWatching from '@/components/dashboard/ContinueWatching'
import StatisticWidget from '@/components/dashboard/StatisticWidget'
import AICoachWidget from '@/components/dashboard/AICoachWidget'
import RecentActivity from '@/components/dashboard/RecentActivity'

export default function DashboardPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-8 space-y-8">
        <HeroBanner />
        <ProgressMetrics />
        <ContinueWatching />
      </div>
      <div className="lg:col-span-4 space-y-8">
        <StatisticWidget />
        <AICoachWidget />
        <RecentActivity />
      </div>
    </div>
  )
}
```

- [ ] **Step 10: Run tests — expect PASS**

```
npm run test:run -- __tests__/pages/dashboard.test.tsx
```
Expected: PASS (4 tests).

- [ ] **Step 11: Verify in browser**

Open `http://localhost:3000/dashboard` — confirm it matches `lectern_workshop_dashboard/screen.png`. Check "Lectern Coach" label is shown (not "Lumina Coach").

- [ ] **Step 12: Commit**

```
git add components/dashboard/ app/(platform)/dashboard/page.tsx __tests__/pages/dashboard.test.tsx
git commit -m "feat: add student dashboard page and all dashboard components"
```

---

## Task 9: Course Catalog

**Files:**
- Create: `components/catalog/SearchBar.tsx`
- Create: `components/catalog/FilterPills.tsx`
- Create: `components/catalog/CourseCard.tsx`
- Create: `app/(platform)/catalog/page.tsx`

- [ ] **Step 1: Write failing test**

Create `__tests__/pages/catalog.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/image', () => ({
  default: ({ src, alt, ...p }: any) => <img src={src} alt={alt} {...p} />,
}))
vi.mock('next/link', () => ({
  default: ({ href, children, ...p }: any) => <a href={href} {...p}>{children}</a>,
}))

describe('Catalog page', () => {
  it('renders Explore Skills headline', async () => {
    const { default: Page } = await import('@/app/(platform)/catalog/page')
    render(<Page />)
    expect(screen.getByText('Explore Skills')).toBeInTheDocument()
  })

  it('renders search bar', async () => {
    const { default: Page } = await import('@/app/(platform)/catalog/page')
    render(<Page />)
    expect(screen.getByPlaceholderText(/Search for courses/i)).toBeInTheDocument()
  })

  it('renders All Topics filter active', async () => {
    const { default: Page } = await import('@/app/(platform)/catalog/page')
    render(<Page />)
    expect(screen.getByText('All Topics')).toBeInTheDocument()
  })

  it('renders course cards', async () => {
    const { default: Page } = await import('@/app/(platform)/catalog/page')
    render(<Page />)
    expect(screen.getByText('Generative AI Engineering')).toBeInTheDocument()
    expect(screen.getByText('Advanced Design Systems')).toBeInTheDocument()
  })

  it('does not mention Quantum brand', async () => {
    const { default: Page } = await import('@/app/(platform)/catalog/page')
    const { container } = render(<Page />)
    expect(container.textContent).not.toContain('Quantum')
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```
npm run test:run -- __tests__/pages/catalog.test.tsx
```

- [ ] **Step 3: Create components/catalog/SearchBar.tsx**

```tsx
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
```

- [ ] **Step 4: Create components/catalog/FilterPills.tsx**

```tsx
const filters = ['All Topics', 'Development', 'Artificial Intelligence', 'Design Systems', 'Data Science']

export default function FilterPills() {
  return (
    <div className="flex overflow-x-auto pb-4 gap-3 no-scrollbar">
      {filters.map((filter, i) => (
        <button
          key={filter}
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
```

- [ ] **Step 5: Create components/catalog/CourseCard.tsx**

```tsx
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
  module?: string
}

export default function CourseCard({
  status, statusColor, category, level, title,
  thumbnailSrc, instructorImage, instructorName, progress, module,
}: CourseCardProps) {
  return (
    <article className="bg-white border border-outline-variant rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row">
      <div className="sm:w-2/5 aspect-video sm:aspect-auto relative overflow-hidden bg-surface-container min-h-[12rem]">
        <Image src={thumbnailSrc} alt={title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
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
              <span className="font-label-sm text-on-surface-variant">{module}</span>
            </div>
            <div className="w-full bg-surface-container h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full" style={{ width: `${progress}%` }} />
            </div>
          </div>
        ) : (
          <button className="w-full py-2.5 border border-primary text-primary font-label-sm rounded-xl hover:bg-primary hover:text-white transition-all">
            Start Learning
          </button>
        )}
      </div>
    </article>
  )
}
```

- [ ] **Step 6: Create app/(platform)/catalog/page.tsx**

```tsx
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
          <a href="#" className="text-primary font-label-sm flex items-center gap-1 hover:underline">
            View All <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </a>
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
            module="Module 4 of 6"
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
```

- [ ] **Step 7: Run tests — expect PASS**

```
npm run test:run -- __tests__/pages/catalog.test.tsx
```
Expected: PASS (5 tests).

- [ ] **Step 8: Verify in browser**

Open `http://localhost:3000/catalog` — confirm layout matches `lectern_workshop_catalog/screen.png`. Confirm "Quantum" brand name is absent.

- [ ] **Step 9: Commit**

```
git add components/catalog/ app/(platform)/catalog/page.tsx __tests__/pages/catalog.test.tsx
git commit -m "feat: add course catalog page with search, filters, and course cards"
```

---

## Task 10: Admin Overview

**Files:**
- Create: `components/admin/MetricCard.tsx`
- Create: `components/admin/EngagementChart.tsx`
- Create: `app/(platform)/admin/page.tsx`

- [ ] **Step 1: Write failing test**

Create `__tests__/pages/admin.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

describe('Admin page', () => {
  it('renders Lectern Digital Workshop title', async () => {
    const { default: Page } = await import('@/app/(platform)/admin/page')
    render(<Page />)
    expect(screen.getByText('Lectern Digital Workshop')).toBeInTheDocument()
  })

  it('renders all three metric cards', async () => {
    const { default: Page } = await import('@/app/(platform)/admin/page')
    render(<Page />)
    expect(screen.getByText('$124,500')).toBeInTheDocument()
    expect(screen.getByText('3,492')).toBeInTheDocument()
    expect(screen.getByText('42m 12s')).toBeInTheDocument()
  })

  it('renders engagement trends chart', async () => {
    const { default: Page } = await import('@/app/(platform)/admin/page')
    render(<Page />)
    expect(screen.getByText('Workshop Engagement Trends')).toBeInTheDocument()
  })

  it('renders Export Report button with ios_share icon', async () => {
    const { default: Page } = await import('@/app/(platform)/admin/page')
    const { container } = render(<Page />)
    expect(screen.getByText('Export Report')).toBeInTheDocument()
    expect(container.textContent).toContain('ios_share')
  })
})
```

- [ ] **Step 2: Run test — expect FAIL**

```
npm run test:run -- __tests__/pages/admin.test.tsx
```

- [ ] **Step 3: Create components/admin/MetricCard.tsx**

```tsx
import type { MetricCardData } from '@/lib/types'

export default function MetricCard({
  icon, iconBg, iconColor, badgeText, badgeStyle,
  label, value, sparkBars, showTrendIcon,
}: MetricCardData) {
  return (
    <div className="bg-white border border-surface-container-high rounded-xl p-6 soft-elevation flex flex-col justify-between min-h-[160px]">
      <div className="flex justify-between items-start">
        <div className={`p-2 ${iconBg} rounded-lg`}>
          <span className={`material-symbols-outlined ${iconColor}`}>{icon}</span>
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold ${badgeStyle}`}>
          {showTrendIcon && <span className="material-symbols-outlined text-sm">trending_up</span>}
          {badgeText}
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="font-label-sm text-on-surface-variant uppercase tracking-wider mb-1">{label}</p>
          <p className="font-headline text-3xl text-on-background">{value}</p>
        </div>
        <div className="h-8 flex items-end gap-0.5">
          {sparkBars.map((bar, i) => (
            <div
              key={i}
              className={`w-1 rounded-t-sm ${bar.color ?? 'bg-primary-container'}`}
              style={{ height: bar.height }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Create components/admin/EngagementChart.tsx**

```tsx
const chartBars = [
  { height: '40%' }, { height: '60%' }, { height: '85%' },
  { height: '50%' }, { height: '70%' }, { height: '90%' }, { height: '65%' },
]

export default function EngagementChart() {
  return (
    <div className="bg-white p-6 rounded-xl border border-outline-variant soft-elevation">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-headline text-lg">Workshop Engagement Trends</h3>
        <div className="flex gap-2">
          <span className="px-3 py-1 bg-surface-container-low rounded-full text-xs font-medium cursor-pointer">Last 7 Days</span>
          <span className="px-3 py-1 text-on-surface-variant hover:bg-surface-container-low rounded-full text-xs font-medium cursor-pointer transition-colors">Last 30 Days</span>
        </div>
      </div>
      <div className="h-64 w-full bg-surface-container-low/30 rounded-lg flex items-end justify-between px-10 pb-4">
        {chartBars.map((bar, i) => (
          <div
            key={i}
            className="w-12 bg-primary/20 rounded-t-lg hover:bg-primary/40 transition-colors"
            style={{ height: bar.height }}
          />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Create app/(platform)/admin/page.tsx**

```tsx
import MetricCard from '@/components/admin/MetricCard'
import EngagementChart from '@/components/admin/EngagementChart'

export default function AdminPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-start md:items-center">
        <div>
          <h2 className="font-headline text-3xl md:text-headline-xl text-on-background">Lectern Digital Workshop</h2>
          <p className="text-on-surface-variant mt-1">Platform performance overview.</p>
        </div>
        <button className="hidden md:flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg hover:opacity-90 transition-opacity font-label-sm soft-elevation">
          <span className="material-symbols-outlined text-lg">ios_share</span>
          Export Report
        </button>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          icon="payments" iconBg="bg-primary/10" iconColor="text-primary"
          badgeText="14.2%" badgeStyle="text-green-600 bg-green-50" showTrendIcon
          label="Total Revenue" value="$124,500"
          sparkBars={[
            { height: '40%' }, { height: '60%' }, { height: '45%' }, { height: '80%' }, { height: '100%' },
          ]}
        />
        <MetricCard
          icon="groups" iconBg="bg-secondary/10" iconColor="text-secondary"
          badgeText="Target: 4k" badgeStyle="text-primary bg-primary/5"
          label="Active Workshop Attendees" value="3,492"
          sparkBars={[
            { height: '30%', color: 'bg-secondary' }, { height: '50%', color: 'bg-secondary' },
            { height: '70%', color: 'bg-secondary' }, { height: '60%', color: 'bg-secondary' },
            { height: '90%', color: 'bg-secondary' },
          ]}
        />
        <MetricCard
          icon="avg_time" iconBg="bg-tertiary-container/10" iconColor="text-tertiary"
          badgeText="Stable" badgeStyle="text-on-surface-variant bg-surface-container-low"
          label="Avg Session Time" value="42m 12s"
          sparkBars={[
            { height: '50%', color: 'bg-tertiary' }, { height: '40%', color: 'bg-tertiary' },
            { height: '60%', color: 'bg-tertiary' }, { height: '55%', color: 'bg-tertiary' },
            { height: '50%', color: 'bg-tertiary' },
          ]}
        />
      </section>

      <EngagementChart />
    </div>
  )
}
```

- [ ] **Step 6: Run tests — expect PASS**

```
npm run test:run -- __tests__/pages/admin.test.tsx
```
Expected: PASS (4 tests).

- [ ] **Step 7: Switch platform role to admin and verify in browser**

In `app/(platform)/layout.tsx` temporarily change:
```ts
const role: UserRole = 'admin'
```
Open `http://localhost:3000/admin` — confirm it matches `lectern_workshop_admin_overview/screen.png`. Then revert to `'student'`.

- [ ] **Step 8: Commit**

```
git add components/admin/ app/(platform)/admin/page.tsx __tests__/pages/admin.test.tsx
git commit -m "feat: add admin overview page with metric cards and engagement chart"
```

---

## Task 11: Full Test Run + Final Verification

- [ ] **Step 1: Run all tests**

```
npm run test:run
```
Expected: all tests PASS. Fix any failures before proceeding.

- [ ] **Step 2: Build production bundle**

```
npm run build
```
Expected: Build completes with no errors. Warnings about images or unused variables are acceptable; TypeScript or missing module errors are not.

- [ ] **Step 3: Verify all four routes**

```
npm run dev
```

| Route | Expected | Screenshot reference |
|---|---|---|
| `http://localhost:3000` | Homepage with glass nav, bento grid | `workshopImage.png` |
| `http://localhost:3000/dashboard` | Student dashboard, StudentSidebar visible, "Lectern Coach" label | `lectern_workshop_dashboard/screen.png` |
| `http://localhost:3000/catalog` | Catalog with search bar, filter pills, "Explore Skills" | `lectern_workshop_catalog/screen.png` |
| `http://localhost:3000/admin`* | Admin metrics, EngagementChart | `lectern_workshop_admin_overview/screen.png` |

*To view admin: temporarily set `role = 'admin'` in `app/(platform)/layout.tsx`.

- [ ] **Step 4: Confirm zero emoji in rendered output**

Open each page. Press `Ctrl+F`, search for any emoji character (paste: 🔥). Confirm zero matches.

- [ ] **Step 5: Final commit**

```
git add .
git commit -m "feat: complete Lectern Digital Workshop platform unification — all 4 pages unified under Next.js App Router"
```
