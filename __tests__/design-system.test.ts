import { readFileSync } from 'fs'
import path from 'path'
import { describe, it, expect } from 'vitest'

describe('design system tokens', () => {
  it('tailwind config contains all CLAUDE.md color tokens', () => {
    const config = readFileSync(path.resolve(__dirname, '../tailwind.config.ts'), 'utf8')
    expect(config).toContain("'primary':                    'rgb(73 62 229 / <alpha-value>)'")
    expect(config).toContain("'secondary':                   'rgb(115 27 229 / <alpha-value>)'")
    expect(config).toContain("'tertiary':                    'rgb(0 99 132 / <alpha-value>)'")
    expect(config).toContain("'background': '#f8f9fb'")
  })

  it('globals.css contains bento-card class', () => {
    const css = readFileSync(path.resolve(__dirname, '../app/globals.css'), 'utf8')
    expect(css).toContain('.bento-card')
    expect(css).toContain('.glass')
    expect(css).toContain('.btn-primary')
  })
})
