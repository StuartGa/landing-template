import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { BrandLogo } from '@/components/ui/BrandLogo'

describe('BrandLogo', () => {
  it('knocks out black background on orange logos by default', () => {
    render(<BrandLogo src="/images/logo-header.webp" alt="Brand" />)
    const img = document.querySelector('img')
    expect(img).toHaveClass('mix-blend-lighten')
    expect(img).not.toHaveClass('invert')
  })

  it('applies white tint when onDark is true', () => {
    render(<BrandLogo src="/images/logo.webp" alt="Brand" onDark />)
    const img = document.querySelector('img')
    expect(img).toHaveClass('brightness-0', 'invert')
    expect(img).not.toHaveClass('mix-blend-lighten')
  })

  it('can disable background knockout', () => {
    render(
      <BrandLogo src="/images/logo-header.webp" alt="Brand" knockoutBackground={false} />,
    )
    const img = document.querySelector('img')
    expect(img).not.toHaveClass('mix-blend-lighten')
  })
})
