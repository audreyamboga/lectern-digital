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
