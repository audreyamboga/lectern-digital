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
