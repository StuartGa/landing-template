import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '@/App'
import { siteContent } from '@/data/siteContent'

describe('App (landing page)', () => {
  it('renders the main hero headline from content', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: siteContent.hero.title })).toBeInTheDocument()
  })

  it('renders all landing section anchors', async () => {
    render(<App />)
    expect(document.getElementById('main-content')).toBeInTheDocument()
    expect(document.getElementById('inicio')).toBeInTheDocument()
    expect(document.getElementById('categorias')).toBeInTheDocument()
    expect(
      await screen.findByRole('heading', { name: siteContent.products.title }),
    ).toBeInTheDocument()
    expect(document.getElementById('productos')).toBeInTheDocument()
    expect(document.getElementById('nosotros')).toBeInTheDocument()
    expect(document.getElementById('contacto')).toBeInTheDocument()
  })

  it('renders featured products from content layer', async () => {
    render(<App />)
    expect(await screen.findByText(siteContent.products.items[0].title)).toBeInTheDocument()
    expect(screen.getByText(siteContent.products.items[4].title)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /ver más productos/i })).toBeInTheDocument()
  })

  it('renders primary CTA in header', () => {
    render(<App />)
    expect(screen.getAllByRole('link', { name: /cotizar/i }).length).toBeGreaterThan(0)
  })
})
