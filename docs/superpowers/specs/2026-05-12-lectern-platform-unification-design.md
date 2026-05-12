# Lectern Digital Workshop — Platform Unification Design Spec

**Date:** 2026-05-12  
**Status:** Approved  
**Scope:** Unify four standalone HTML design pages into a single cohesive Next.js 14 App Router platform. No redesign. No new features. Pixel-accurate translation of existing designs.

---

## 1. Goal

Four separate HTML files (homepage, student dashboard, course catalog, admin overview) were designed in Google Stitch as isolated screens. This spec defines how to merge them into one scalable Next.js project under the **Lectern Digital Workshop** brand without losing a single design detail.

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 App Router |
| Language | TypeScript |
| Styling | Tailwind CSS v3 |
| UI Components | shadcn/ui (where applicable) |
| Animation | Framer Motion |
| Icons | Material Symbols Outlined (Google Fonts) — NO emojis anywhere |
| Fonts | `next/font/google` → Outfit + Inter |
| Images | `next/image` — all existing `lh3.googleusercontent.com/aida-public/` URLs preserved |
| Backend (later) | Supabase — auth, database, storage |

---

## 3. Design System (CLAUDE.md → tailwind.config.ts)

`tailwind.config.ts` is the single source of truth. No inline hex values in components.

### 3.1 Color Tokens

```ts
colors: {
  primary:                    '#493ee5',
  'on-primary':               '#ffffff',
  'primary-container':        '#635bff',
  'on-primary-container':     '#fefaff',
  'inverse-primary':          '#c3c0ff',
  'primary-fixed':            '#e2dfff',
  'primary-fixed-dim':        '#c3c0ff',
  'on-primary-fixed':         '#0f0069',
  'on-primary-fixed-variant': '#321ed2',

  secondary:                    '#731be5',
  'on-secondary':               '#ffffff',
  'secondary-container':        '#8d42ff',
  'on-secondary-container':     '#fdf6ff',
  'secondary-fixed':            '#ebdcff',
  'secondary-fixed-dim':        '#d4bbff',
  'on-secondary-fixed':         '#270058',
  'on-secondary-fixed-variant': '#5d00c2',

  tertiary:                    '#006384',
  'on-tertiary':               '#ffffff',
  'tertiary-container':        '#007da6',
  'on-tertiary-container':     '#f9fcff',
  'tertiary-fixed':            '#c2e8ff',
  'tertiary-fixed-dim':        '#75d1ff',
  'on-tertiary-fixed':         '#001e2b',
  'on-tertiary-fixed-variant': '#004d67',

  background:                  '#f8f9fb',
  'on-background':             '#191c1e',
  surface:                     '#f8f9fb',
  'on-surface':                '#191c1e',
  'surface-variant':           '#e1e2e4',
  'on-surface-variant':        '#464555',
  'surface-tint':              '#4c42e9',
  'surface-dim':               '#d9dadc',
  'surface-bright':            '#f8f9fb',
  'surface-container-lowest':  '#ffffff',
  'surface-container-low':     '#f2f4f6',
  'surface-container':         '#edeef0',
  'surface-container-high':    '#e7e8ea',
  'surface-container-highest': '#e1e2e4',
  'inverse-surface':           '#2e3132',
  'inverse-on-surface':        '#f0f1f3',

  outline:         '#777587',
  'outline-variant': '#c7c4d8',

  error:             '#ba1a1a',
  'on-error':        '#ffffff',
  'error-container': '#ffdad6',
  'on-error-container': '#93000a',

  // Accent — ratings & critical notifications only
  amber: '#FFB020',
}
```

### 3.2 Typography Scale

```ts
fontFamily: {
  headline: ['Outfit', 'sans-serif'],
  body:     ['Inter',  'sans-serif'],
},
fontSize: {
  'headline-xl':       ['48px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
  'headline-lg':       ['32px', { lineHeight: '1.3', fontWeight: '600' }],
  'headline-lg-mobile':['28px', { lineHeight: '1.2', fontWeight: '700' }],
  'headline-md':       ['24px', { lineHeight: '1.4', fontWeight: '600' }],
  'body-lg':           ['18px', { lineHeight: '1.6', fontWeight: '400' }],
  'body-md':           ['16px', { lineHeight: '1.5', fontWeight: '400' }],
  'label-sm':          ['12px', { lineHeight: '1',   letterSpacing: '0.05em', fontWeight: '600' }],
},
```

### 3.3 Spacing

```ts
spacing: {
  'gutter':           '1.5rem',   // 24px — internal card gutters
  'bento-gap':        '1rem',     // 16px — gap between bento cells
  'card-padding':     '1.5rem',   // 24px minimum internal card padding
  'section-gap':      '4rem',     // 64px — between major page sections
  'container-margin': '2rem',     // 32px — page edge margins
},
```

### 3.4 Border Radius

```ts
borderRadius: {
  DEFAULT: '0.25rem',   // 4px
  lg:      '0.75rem',   // 12px — buttons, inputs
  xl:      '1rem',      // 16px
  '2xl':   '1.5rem',    // 24px — bento cards (main containers)
  full:    '9999px',    // pills — progress bars, avatars, category tags
},
```

### 3.5 Global CSS Rules (`globals.css`)

```css
/* Typography */
h1, h2, h3, h4, .font-headline { font-family: 'Outfit', sans-serif; }
body { font-family: 'Inter', sans-serif; background-color: #f8f9fb; }

/* Bento card — Surface Layer */
.bento-card {
  background-color: #ffffff;
  border: 1px solid #e7e8ea;
  border-radius: 1.5rem;           /* 24px */
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.bento-card:hover {
  border-color: #635bff;
  box-shadow: 0 4px 20px rgba(99, 91, 255, 0.08);
}

/* Glassmorphism — Interactive Layer (AI widget, dropdowns, header) */
.glass {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(225, 226, 228, 0.5);
}

/* Primary button */
.btn-primary {
  background-color: #493ee5;
  color: #ffffff;
  border-radius: 0.75rem;          /* 12px */
  box-shadow: 0 4px 14px rgba(73, 62, 229, 0.25);
  transition: transform 0.15s ease, opacity 0.15s ease;
}
.btn-primary:hover  { transform: scale(1.02); }
.btn-primary:active { transform: scale(0.98); }

/* Secondary button */
.btn-secondary {
  background: transparent;
  border: 1px solid #493ee5;
  color: #493ee5;
  border-radius: 0.75rem;
  transition: transform 0.15s ease;
}
.btn-secondary:hover { transform: scale(1.02); }

/* Scrollbar hide utility */
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

/* Admin sparkline bars */
.spark-bar {
  width: 4px;
  background-color: #635bff;
  border-radius: 1px;
}
```

### 3.6 Elevation System

| Layer | Treatment |
|---|---|
| Base | `bg-background` (#f8f9fb) — page background |
| Surface | White card + `border border-surface-container-highest` + `shadow-[0_4px_20px_rgba(0,0,0,0.04)]` |
| Interactive | `.glass` class — backdrop-blur 12px + bg-white/80 |
| Primary Actions | `.btn-primary` — solid color + glow shadow |

---

## 4. Route Architecture

```
app/
├── layout.tsx                        ← Root layout: fonts (next/font), providers, globals.css
├── globals.css
│
├── (public)/
│   ├── layout.tsx                    ← TopNav layout (glass header, fixed)
│   └── page.tsx                      ← Homepage
│
└── (platform)/
    ├── layout.tsx                    ← PlatformShell: role → StudentSidebar | AdminSidebar
    ├── dashboard/
    │   └── page.tsx                  ← Student dashboard
    ├── catalog/
    │   └── page.tsx                  ← Course catalog
    └── admin/
        └── page.tsx                  ← Admin overview
```

**URL map:**

| URL | Page | Role |
|---|---|---|
| `/` | Homepage | Public |
| `/dashboard` | Student dashboard | Student |
| `/catalog` | Course catalog | Student |
| `/admin` | Admin overview | Admin |

---

## 5. Component Architecture

### 5.1 Navigation

**`TopNav.tsx`** — Homepage only  
- Fixed, full-width, `.glass` background (`rgba(255,255,255,0.8)` + `backdrop-blur-xl`)
- Left: Lectern logo mark (rounded-lg `bg-primary-container`) + `menu_book` Material Symbol + "Lectern" wordmark (Outfit bold)
- Center (desktop): Courses, Workshops, Mentors, About links
- Right: Login button + avatar (`w-8 h-8 rounded-full`)
- Height: `h-16`

**`StudentSidebar.tsx`** — Student platform pages  
- Fixed left, `w-64`, white background, `border-r border-surface-container-highest`
- Top: Lectern logo mark + "Lectern" wordmark (Outfit bold)
- Nav items (Material Symbols icons):
  - `dashboard` → Dashboard
  - `explore` → Course Catalog
  - `workspace_premium` → Certificates
  - `settings` → Settings
  - `logout` → Logout (text-error on hover)
- Active item: `bg-primary/10 text-primary rounded-xl font-semibold`
- Hover: `hover:bg-surface-container-low rounded-xl`
- Bottom: User profile strip (avatar + name + role label)

**`AdminSidebar.tsx`** — Admin platform pages  
- Fixed left, `w-80`, `bg-surface-container-low`, `border-r border-outline-variant`
- Top: Admin user portrait (h-12 w-12 rounded-lg `border-2 border-primary-container`) + name + "Workshop Lead" label
- Nav items (Material Symbols icons):
  - `dashboard` → Overview
  - `groups` → Attendees
  - `inventory_2` → Workshop Assets
  - `monitoring` → Analytics
  - `settings` → Settings (pushed to bottom with `mt-auto`)
- Active item: `bg-primary text-white rounded-lg font-semibold`
- Hover: `hover:bg-white soft-elevation hover:text-primary`

**`MobileBottomNav.tsx`** — All platform pages, mobile only (`lg:hidden`)  
- Fixed bottom, white/90 + `backdrop-blur-md`, `border-t border-outline-variant`, `h-20 pb-4`
- Student tabs: Dashboard (`dashboard`), Lessons (`book`), Coach (`smart_toy`), Profile (`person`)
- Admin tabs: Overview (`dashboard`), Attendees (`groups`), Analytics (`monitoring`), Assets (`inventory_2`), Profile (`person`)
- Active tab: `text-primary`; inactive: `text-on-surface-variant`

### 5.2 Platform Shell

**`(platform)/layout.tsx`**  
```tsx
// role hardcoded now; will be replaced with Supabase session.user.role
const role: UserRole = "student"

// StudentSidebar is w-64 (256px); AdminSidebar is w-80 (320px) — margin must match
const mainMargin = role === "admin" ? "lg:ml-80" : "lg:ml-64"

return (
  <div className="flex min-h-screen bg-background text-on-background antialiased">
    {role === "admin" ? <AdminSidebar /> : <StudentSidebar />}
    <main className={`flex-1 ${mainMargin} p-6 lg:p-10 max-w-[1600px]`}>
      {children}
    </main>
    <MobileBottomNav role={role} />
  </div>
)
```

### 5.3 Homepage Components (`components/home/`)

**`HeroSection.tsx`**  
- Centered, `py-12`, `space-y-6`
- Badge pill: `bg-primary-container/10 border border-primary-container/20 text-primary` + `✨` replaced with `auto_awesome` Material Symbol
- H1: `font-headline text-headline-xl text-on-background` — "Elevate Your Digital Craft with **Lectern**" (primary color on brand name)
- Subtext: `font-body text-body-lg text-on-surface-variant max-w-2xl`
- CTA row: `.btn-primary` "Start Learning" + `.btn-secondary` "Browse Catalog"
- Social proof: 3 overlapping avatars (`-space-x-2`) + "Trusted by 50k+ professionals"
- Images: three `lh3.googleusercontent.com/aida-public/` student avatar URLs preserved

**`BentoGrid.tsx`**  
- Section header: headline-lg left + "View all categories" link right (arrow_forward icon)
- Grid: `grid-cols-1 md:grid-cols-12 gap-bento-gap`
- Featured card (col-span-8): `.bento-card p-8` — "Applied Product Design", `rocket_launch` icon (opacity-10 bg decoration), enrolled + duration stats with `groups` / `schedule` icons
- Stats card (col-span-4): `bg-surface-container-low` — SVG circular ring + "98% Success Rate"
- Three category cards (4+4+4): Systems Engineering (`terminal`), Applied AI (`psychology`), Frontend Mastery (`architecture`) — each with icon container + headline + "Explore path" link

**`PlatformPreview.tsx`**  
- `bg-surface-container-high rounded-3xl p-8 md:p-12`
- 2-col grid: left = headline + feature list with `check_circle` icons; right = dashboard preview image with glow blur effect
- Image: preserved `lh3.googleusercontent.com/aida-public/` dashboard screenshot URL

**`FinalCTA.tsx`**  
- `py-20 text-center space-y-8`
- "Ready to level up?" headline + subtext
- Dark CTA button (`bg-on-background text-background rounded-2xl`)

### 5.4 Student Dashboard Components (`components/dashboard/`)

**`HeroBanner.tsx`**  
- `bg-primary-container rounded-[2rem] p-8 lg:p-12 overflow-hidden text-white`
- "ONLINE COURSE" label-sm uppercase
- H1: "Good morning, Alex." + "Sharpen Your Skills with Professional Courses" (lighter weight)
- "Join Now" white button with `arrow_forward` icon
- Background decoration: `auto_awesome` Material Symbol, 300px, opacity-10

**`ProgressMetrics.tsx`**  
- `grid grid-cols-1 md:grid-cols-3 gap-4`
- Each card: white, `rounded-2xl p-6`, icon container (tinted per course) + lesson count label + course name
- Icons: `data_object` (UI/UX), `branding_watermark` (Branding), `code` (Front End)

**`ContinueWatching.tsx`**  
- Section header + carousel nav (prev/next buttons — left outline, right `bg-primary`)
- `grid grid-cols-1 md:grid-cols-2 gap-6`
- Each course card: `rounded-3xl overflow-hidden border`, `h-48` image with `favorite` icon overlay, category tag + completion % + course title + instructor + Resume button
- Images: `lh3.googleusercontent.com/aida-public/` course thumbnail URLs preserved

**`StatisticWidget.tsx`**  
- `rounded-[2rem] p-8 border`
- SVG circular progress ring (32% filled, primary stroke, `stroke-linecap: round`)
- Avatar centred inside ring with `bg-primary text-white text-[10px] px-2 py-0.5 rounded-full` percentage badge
- "Good Morning Alex" + encouragement text
- Weekly bar chart: 3 grouped bars (Aug 1-10, 11-20, 21-30) — primary color, varying heights

**`AICoachWidget.tsx`**  
- `bg-primary/5 rounded-[2rem] p-8 border border-primary/10`
- Header: `smart_toy` icon (`bg-primary text-white rounded-xl`) + "Lectern Coach" (was "Lumina Coach") + "Online Now" in primary
- Chat bubble (white card, `rounded-tl-none`) with AI message text
- Input field: `bg-white rounded-xl py-3 px-4` + `send` icon button
- Background decoration: `psychology` icon, 120px, `text-primary/5`

**`RecentActivity.tsx`**  
- Timeline: dot (`w-2 h-2 rounded-full bg-primary ring-4 ring-primary/10`) + activity title + description + time
- "See All Activity" button: `bg-surface-container rounded-xl`

### 5.5 Course Catalog Components (`components/catalog/`)

**`SearchBar.tsx`**  
- `max-w-3xl rounded-full py-4 pl-14 pr-6`
- `search` icon left, `text-on-background placeholder-on-surface-variant`
- Focus state: `focus:border-primary focus:ring-4 focus:ring-primary/10`

**`FilterPills.tsx`**  
- Horizontal scroll row (`overflow-x-auto hide-scrollbar gap-3`)
- Active pill: `bg-primary text-white shadow-md shadow-primary/20`
- Inactive pill: `bg-white border border-outline-variant hover:border-primary hover:text-primary`
- All pills: `rounded-full px-6 py-2.5 active:scale-95`

**`CourseCard.tsx`**  
- Horizontal card: `flex flex-col sm:flex-row`, `rounded-xl overflow-hidden`
- Left: image (2/5 width, `object-cover group-hover:scale-105`) + status badge (`bg-white/90 backdrop-blur`)
- Right: category tag + course title + instructor (avatar + name) + progress bar OR "Start Learning" button
- Progress bar: `h-1.5 rounded-full bg-surface-container` track + `bg-primary` fill
- Images: `lh3.googleusercontent.com/aida-public/` course + instructor URLs preserved

### 5.6 Admin Components (`components/admin/`)

**`MetricCard.tsx`**  
- `metric-card rounded-xl p-6` (white, `border border-surface-container-high`, `soft-elevation`)
- Top row: icon container (tinted) + trend badge (green `trending_up` or `text-primary` target label)
- Bottom row: label-sm uppercase + headline-lg value + sparkline (5 `.spark-bar` divs)
- Revenue: `payments` icon, green trend
- Attendees: `groups` icon (secondary tint), target badge
- Session time: `avg_time` icon (tertiary tint), "Stable" badge

**`EngagementChart.tsx`**  
- White card, `rounded-xl p-6 border soft-elevation`
- Header: "Workshop Engagement Trends" + time-range pills ("Last 7 Days" / "Last 30 Days")
- Chart area: `h-64 bg-surface-container-low/30 rounded-lg` with 7 `bg-primary/20` bar divs (varying heights, `hover:bg-primary/40`)

---

## 6. Images — Preserved URLs

All images from the original HTML files are carried over using `next/image`. The `lh3.googleusercontent.com/aida-public/` URLs are placeholders until real content is loaded via Supabase Storage. They are NOT replaced.

| Section | Image | Source |
|---|---|---|
| Homepage TopNav | User avatar | `aida-public/AB6AXuCumHStIMS3...` |
| Homepage Hero | Student avatars (×3) | `aida-public/AB6AXuCS_S6btPd...` etc. |
| Homepage Platform Preview | Dashboard screenshot | `aida-public/AB6AXuDfet204UI...` |
| Student Dashboard Hero | (gradient, no image) | — |
| Dashboard Continue Watching | Course thumbnails (×2) | `aida-public/AB6AXuAFf-dH0Di...` etc. |
| Dashboard Statistic | User avatar inside ring | `aida-public/AB6AXuBTYZmGyAEJ...` |
| Dashboard Sidebar | User avatar | `aida-public/AB6AXuBHRSQKqUHA...` |
| Catalog Sidebar | Student portrait | `aida-public/AB6AXuB0PdX9Fk6N...` |
| Catalog Course cards | Course thumbnails (×2) + instructors (×2) | `aida-public/AB6AXuAGkSB_YGv...` etc. |
| Admin Sidebar | Instructor portrait | `aida-public/AB6AXuDh3tLQXdSD...` |

---

## 7. Icons — Material Symbols Outlined Only

All icons use the **Material Symbols Outlined** font. `next/font/google` does not support icon fonts — Material Symbols must be loaded via a `<link>` tag in the root layout `<head>`. Outfit and Inter are loaded via `next/font/google` separately. No emoji characters anywhere in the codebase.

```tsx
// app/layout.tsx — root layout head
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

Icon usage pattern throughout all components:
```tsx
<span className="material-symbols-outlined">icon_name</span>
// With fill variation:
<span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>icon_name</span>
```

**Complete icon inventory from source files:**

| Icon name | Used in |
|---|---|
| `menu_book` | TopNav logo |
| `arrow_forward` | Hero CTA, "View all", Catalog links |
| `rocket_launch` | Homepage featured bento card decoration |
| `groups` | Homepage course stats, Admin sidebar + metric |
| `schedule` | Homepage course duration |
| `terminal` | Homepage Systems Engineering category |
| `psychology` | Homepage Applied AI category, AI Coach decoration |
| `architecture` | Homepage Frontend Mastery category |
| `check_circle` | Platform preview feature list |
| `auto_awesome` | Student dashboard sidebar logo, hero decoration |
| `dashboard` | Student + Admin sidebar nav |
| `mail` | Student sidebar (Inbox) |
| `book` | Student sidebar (Lesson), mobile nav |
| `assignment` | Student sidebar (Task) |
| `settings` | Both sidebars |
| `logout` | Student sidebar |
| `smart_toy` | AI Coach widget header, mobile nav |
| `person` | Both mobile nav bars |
| `data_object` | Dashboard UI/UX progress card |
| `branding_watermark` | Dashboard Branding progress card |
| `code` | Dashboard Front End progress card |
| `chevron_left` / `chevron_right` | Continue Watching carousel nav |
| `favorite` | Course card save button |
| `more_horiz` | Statistic widget menu |
| `send` | AI Coach input |
| `search` | Catalog search bar |
| `explore` | Catalog sidebar nav |
| `workspace_premium` | Catalog sidebar Certificates |
| `home` | Homepage mobile nav |
| `school` | Homepage mobile nav (My Class) |
| `menu` | Mobile top bars |
| `ios_share` | Admin export button |
| `payments` | Admin Revenue metric |
| `avg_time` | Admin Session Time metric |
| `inventory_2` | Admin sidebar + mobile nav |
| `monitoring` | Admin Analytics nav item |
| `trending_up` | Admin Revenue trend badge |

---

## 8. Brand Unification

| File | Old name | New name |
|---|---|---|
| `workshopDashboard.html` | "Lumina AI" / "Lumina Coach" | "Lectern" / "Lectern Coach" |
| `workshopCatalog.html` | "Quantum" | "Lectern" |
| `admin.html` | "Lectern" | No change |
| `index.html` | "Lectern" | No change |

All `<title>` tags → "Lectern Digital Workshop"

---

## 9. What Changes vs. What Stays the Same

### Changes (required for unification)
- HTML files → Next.js `.tsx` components and pages
- CDN Tailwind → `tailwind.config.ts` with identical tokens
- `<a href="#">` links → Next.js `<Link>` components
- `<img>` tags → `next/image` (same `src` URLs)
- Google Fonts `<link>` tags → `next/font/google` (eliminates FOUC)
- Inline `tailwind.config` objects → single unified config
- Brand names "Lumina AI" and "Quantum" → "Lectern Digital Workshop"
- `role` prop on platform layout: hardcoded `"student"` | `"admin"` (Supabase replaces this later)

### Stays Identical
- Every color value and token name
- All spacing and padding values
- All border-radius values (24px cards, 12px buttons, pill progress bars)
- All bento grid structures (col-span values, gap sizes)
- All component layouts and visual hierarchy
- All glassmorphism effects (backdrop-blur-12px, white/80 bg)
- All hover and transition effects (scale-1.02 buttons, border-color on cards)
- All Mobile bottom navigation patterns and tab structures
- All image URLs (`lh3.googleusercontent.com/aida-public/...`)
- All Material Symbols Outlined icon names and usage patterns
- All SVG elements (circular progress rings, sparkline bars)
- All typography scales, weights, and letter-spacing values

---

## 10. Future Extensibility (Not in Scope Now)

These are noted only so the architecture does not block them:

- **Auth:** Replace `const role = "student"` in `(platform)/layout.tsx` with `await supabase.auth.getUser()` + a `middleware.ts` that redirects `/admin/*` if role ≠ admin
- **AI Coach:** The `AICoachWidget.tsx` component is already isolated — API integration plugs directly in
- **Course content:** `CourseCard.tsx` accepts a typed `Course` prop — swap static data for Supabase queries
- **Admin course management:** New route `(platform)/admin/courses/` — same AdminSidebar layout, new page component

---

## 11. Shared TypeScript Types (`lib/types.ts`)

```ts
export type UserRole = "student" | "admin"

export interface NavItem {
  label: string
  href: string
  icon: string           // Material Symbol name
  activeIcon?: string    // filled variant if different
}

export interface Course {
  id: string
  title: string
  category: string
  instructor: string
  thumbnailUrl: string
  progress?: number      // 0-100
  totalLessons: number
  completedLessons: number
}
```
