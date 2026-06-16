/**
 * Global site configuration — SEO, canonical URLs, and deployment settings.
 * Update this file when forking the template for a new client.
 */
export const siteConfig = {
  name: 'Tu Marca',
  legalName: 'Tu Marca S.A. de C.V.',
  title: 'Tu Marca — Soluciones para tu industria',
  description:
    'Descripción breve de tu empresa para buscadores. Máximo ~160 caracteres recomendado.',
  keywords: ['industria', 'servicios', 'México', 'tu marca'],
  /** Production URL without trailing slash */
  url: 'https://stuartga.github.io/landing-template',
  locale: 'es_MX',
  lang: 'es',
  ogImage: '/images/hero.webp',
  themeColor: '#131313',
  email: 'contacto@tu-marca.com',
  phone: '+52-55-0000-0000',
  country: 'MX',
  /** GitHub Pages base path — must match `base` in vite.config.ts */
  basePath: '/landing-template/',
  /** Navigation anchors that must exist in `siteContent.navigation` */
  requiredNavAnchors: ['#inicio', '#productos', '#nosotros', '#contacto'] as const,
} as const

/** Builds an absolute URL for Open Graph, JSON-LD, and canonical links. */
export function absoluteUrl(path = ''): string {
  if (!path) return siteConfig.url
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${siteConfig.url}${normalized}`
}
