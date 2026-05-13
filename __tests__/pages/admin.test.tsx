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
