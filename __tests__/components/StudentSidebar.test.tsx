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
