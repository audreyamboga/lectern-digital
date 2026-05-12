import { readFileSync } from 'fs'
import { describe, it, expect } from 'vitest'

describe('design system tokens', () => {
  it('tailwind config contains all CLAUDE.md color tokens', () => {
    const config = readFileSync('tailwind.config.ts', 'utf8')
    expect(config).toContain("'primary': '#493ee5'")
    expect(config).toContain("'secondary': '#731be5'")
    expect(config).toContain("'tertiary': '#006384'")
    expect(config).toContain("'background': '#f8f9fb'")
  })

  it('globals.css contains bento-card class', () => {
    const css = readFileSync('app/globals.css', 'utf8')
    expect(css).toContain('.bento-card')
    expect(css).toContain('.glass')
    expect(css).toContain('.btn-primary')
  })
})
