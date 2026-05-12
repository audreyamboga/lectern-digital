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
