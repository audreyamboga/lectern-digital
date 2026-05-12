---
name: Premium Workshop Studio
colors:
  surface: '#f8f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f8f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#edeef0'
  surface-container-high: '#e7e8ea'
  surface-container-highest: '#e1e2e4'
  on-surface: '#191c1e'
  on-surface-variant: '#464555'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f3'
  outline: '#777587'
  outline-variant: '#c7c4d8'
  surface-tint: '#4c42e9'
  primary: '#493ee5'
  on-primary: '#ffffff'
  primary-container: '#635bff'
  on-primary-container: '#fefaff'
  inverse-primary: '#c3c0ff'
  secondary: '#731be5'
  on-secondary: '#ffffff'
  secondary-container: '#8d42ff'
  on-secondary-container: '#fdf6ff'
  tertiary: '#006384'
  on-tertiary: '#ffffff'
  tertiary-container: '#007da6'
  on-tertiary-container: '#f9fcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e2dfff'
  primary-fixed-dim: '#c3c0ff'
  on-primary-fixed: '#0f0069'
  on-primary-fixed-variant: '#321ed2'
  secondary-fixed: '#ebdcff'
  secondary-fixed-dim: '#d4bbff'
  on-secondary-fixed: '#270058'
  on-secondary-fixed-variant: '#5d00c2'
  tertiary-fixed: '#c2e8ff'
  tertiary-fixed-dim: '#75d1ff'
  on-tertiary-fixed: '#001e2b'
  on-tertiary-fixed-variant: '#004d67'
  background: '#f8f9fb'
  on-background: '#191c1e'
  surface-variant: '#e1e2e4'
typography:
  headline-xl:
    fontFamily: Outfit
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Outfit
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Outfit
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Outfit
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-margin: 2rem
  gutter: 1.5rem
  section-gap: 4rem
  card-padding: 1.5rem
  bento-gap: 1rem
---

## Brand & Style

The visual identity of this design system centers on a "Premium Corporate Modern" aesthetic. It balances the approachability of digital learning with the high-end precision of a professional workshop. The interface relies on significant whitespace and a modular "Bento-grid" architecture to organize complex educational data into digestible, high-fidelity containers.

The emotional response should be one of clarity, technological empowerment, and academic prestige. This is achieved through a mix of **Minimalism** for content areas and **Glassmorphism** for interactive overlays and floating widgets. The system utilizes soft, large-radius corners to maintain a friendly tone while using sharp, vibrant accents to denote progress and action.

## Colors

The palette is rooted in a sophisticated "Tech-Purple" spectrum. The primary action color is a vibrant violet-blue, supported by a softer lavender for secondary interactive elements. 

- **Primary & Secondary:** Used for high-contrast buttons, progress indicators, and active navigation states.
- **Tertiary:** A bright sky blue reserved for AI-assistant highlights and specific success metrics.
- **Neutrals:** The background uses an off-white/very light gray to reduce eye strain, while cards and containers utilize pure white to "pop" against the base layer. 
- **Accents:** Occasional use of warm amber (#FFB020) for ratings and critical notifications.

## Typography

This design system uses a dual-font strategy. **Outfit** is utilized for headings to provide a geometric, modern, and high-end feel that commands attention. **Inter** is the workhorse for all body text, UI labels, and data inputs, chosen for its exceptional legibility at small sizes and professional utilitarian aesthetic.

Headlines should utilize tight letter-spacing and bold weights to create a strong visual hierarchy. Body text maintains a generous line height (1.5x - 1.6x) to ensure long-form educational content remains readable.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy for desktop (1440px max-width) which transitions to a **Fluid Grid** for mobile devices. The core of the experience is the "Bento-grid" — a collection of cards with varying aspect ratios that fit together seamlessly.

- **Desktop:** 12-column grid with 24px gutters.
- **Tablet:** 8-column grid with 16px gutters.
- **Mobile:** 4-column grid with 16px margins.

Spacing is aggressive; ample white space between sections (64px+) is required to maintain the "premium" feel. Internal card padding should never drop below 24px to ensure content does not feel cramped.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and **Ambient Shadows**. 

1. **Base Layer:** The light gray application background.
2. **Surface Layer:** White cards and bento containers with a very soft, diffused shadow (0px 4px 20px rgba(0,0,0,0.04)) and a 1px border (#E2E8F0).
3. **Interactive Layer:** Floating AI widgets or dropdown menus utilize **Glassmorphism**, featuring a backdrop blur of 12px and a semi-transparent white fill (opacity 80%).
4. **Primary Actions:** Buttons use a saturated solid color with a subtle matching glow shadow to appear elevated above all other elements.

## Shapes

The shape language is defined by large, "squircle"-inspired rounded corners. 
- **Main Containers/Cards:** 24px (rounded-xl) to create the signature Bento-grid look.
- **Buttons & Inputs:** 12px (rounded-lg) for a modern, tactile feel.
- **Progress Bars:** Fully rounded (pill-shaped) to represent fluid movement and completion.
- **Avatars:** Circular (pill-shaped) to contrast against the predominantly rectangular grid.

## Components

### Buttons
Primary buttons are high-contrast purple with white text. Secondary buttons use a transparent background with a 1px border and primary-colored text. Hover states should involve a slight scale increase (1.02x) rather than a drastic color change.

### Cards
Cards are the primary unit of the UI. Every card must have a white background, a 24px corner radius, and a subtle 1px border. "Active" or "Featured" cards can use a light purple tint or a gradient border.

### Progress Indicators
Progress is shown through thick, pill-shaped bars. Use the primary purple for standard progress and the tertiary sky blue for "AI-assisted" or "Fast-track" milestones.

### AI Assistant Widgets
These should feel native, not like third-party plugins. Use a glassmorphic background, vibrant sky-blue accents, and a distinct icon (like a sparkle or star) to differentiate AI insights from standard platform data.

### Inputs & Selection
Text fields use a light gray fill (#F8F9FB) with no border until focused. When focused, they transition to a white fill with a primary-colored 2px border. Radio buttons and checkboxes, when selected, should fill with the primary color and use a "shrink-wrap" animation.