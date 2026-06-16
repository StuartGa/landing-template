import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FeaturedProductsSection } from '@/components/sections/FeaturedProductsSection'
import { siteContent } from '@/data/siteContent'

describe('FeaturedProductsSection', () => {
  it('shows initial product count from content config', () => {
    render(<FeaturedProductsSection />)
    const visible = siteContent.products.items.slice(0, siteContent.products.initialVisibleCount)
    for (const product of visible) {
      expect(screen.getByText(product.title)).toBeInTheDocument()
    }
    const hidden = siteContent.products.items.slice(siteContent.products.initialVisibleCount)
    for (const product of hidden) {
      expect(screen.queryByText(product.title)).not.toBeInTheDocument()
    }
  })

  it('expands to show all products when the arrow control is clicked', async () => {
    const user = userEvent.setup()
    render(<FeaturedProductsSection />)

    await user.click(screen.getByRole('button', { name: /ver más productos/i }))

    for (const product of siteContent.products.items) {
      expect(screen.getByText(product.title)).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: /ver menos productos/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    )
  })
})
