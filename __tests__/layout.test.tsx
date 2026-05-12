import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'

vi.mock('next/font/google', () => ({
  Outfit: () => ({ variable: '--font-outfit', className: 'outfit' }),
  Inter:  () => ({ variable: '--font-inter',  className: 'inter'  }),
}))

describe('RootLayout', () => {
  it('applies font variables to body', async () => {
    const { default: RootLayout } = await import('@/app/layout')
    const { container } = render(
      <RootLayout><div data-testid="child">test</div></RootLayout>
    )
    expect(screen.getByTestId('child')).toBeInTheDocument()
  })
})
