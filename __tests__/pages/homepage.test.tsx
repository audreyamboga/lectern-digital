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
