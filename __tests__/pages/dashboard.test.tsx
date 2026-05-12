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
