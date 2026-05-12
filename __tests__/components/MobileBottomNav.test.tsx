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
