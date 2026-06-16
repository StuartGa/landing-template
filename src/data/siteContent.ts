import type { SiteContent } from '@/types'

/**
 * Landing page content — the main file to edit for each new client.
 *
 * Replace copy, image paths, navigation, and CTAs here.
 * Components stay unchanged; only this file + `config/site.ts` + theme colors.
 */
export const siteContent: SiteContent = {
  brand: {
    name: 'Tu Marca',
    tagline: 'Tu propuesta de valor en una línea',
    logoHeader: '/images/logo-header.webp',
    logoFooter: '/images/logo-icon.webp',
    logo: '/images/logo.webp',
    logoIcon: '/images/logo-icon.webp',
    logoWhite: '/images/logo-white.webp',
  },

  navigation: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Productos', href: '#productos' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Contacto', href: '#contacto' },
  ],

  hero: {
    eyebrow: 'Tu propuesta de valor',
    title: 'Un titular claro que comunique tu beneficio principal.',
    description:
      'Un párrafo breve que explique qué hace tu empresa y por qué deberían confiar en ti.',
    primaryCta: { label: 'Solicitar cotización', href: '#contacto' },
    secondaryCta: { label: 'Ver soluciones', href: '#categorias' },
    image: '/images/hero.webp',
    imageAlt: 'Imagen principal de tu producto o servicio',
  },

  categories: [
    {
      id: 'linea-1',
      title: 'Línea 1',
      description: 'Descripción corta de tu primera línea de producto o servicio.',
      image: '/images/category-1.webp',
      imageAlt: 'Imagen de la línea 1',
      href: '#productos',
    },
    {
      id: 'linea-2',
      title: 'Línea 2',
      description: 'Descripción corta de tu segunda línea de producto o servicio.',
      image: '/images/category-2.webp',
      imageAlt: 'Imagen de la línea 2',
      href: '#productos',
    },
    {
      id: 'linea-3',
      title: 'Línea 3',
      description: 'Descripción corta de tu tercera línea de producto o servicio.',
      image: '/images/category-3.webp',
      imageAlt: 'Imagen de la línea 3',
      href: '#productos',
    },
  ],

  experience: {
    eyebrow: 'Experiencia',
    title: 'Años construyendo confianza con tus clientes.',
    description: 'Breve texto sobre trayectoria, compromiso y diferenciadores clave.',
    cta: { label: 'Conócenos más', href: '#nosotros' },
    stats: [
      { id: 'years', value: '10+', label: 'Años de experiencia', icon: 'calendar' },
      { id: 'delivery', value: 'Entregas', label: 'Puntuales', icon: 'delivery' },
      { id: 'coverage', value: 'Cobertura', label: 'Nacional', icon: 'coverage' },
      { id: 'support', value: 'Atención', label: 'Personalizada', icon: 'support' },
    ],
  },

  operational: {
    eyebrow: 'Operación',
    title: 'Precisión y calidad en cada proyecto.',
    description: 'Texto sobre procesos, certificaciones o estándares que respaldan tu oferta.',
    image: '/images/operational.webp',
    imageAlt: 'Imagen de operaciones o instalaciones',
  },

  products: {
    eyebrow: 'Productos destacados',
    title: 'Soluciones para cada necesidad.',
    viewAllHref: '#productos',
    initialVisibleCount: 5,
    items: [
      {
        id: 'producto-1',
        title: 'Producto 1',
        description: 'Descripción del producto o servicio destacado número uno.',
        image: '/images/product-1.webp',
        imageAlt: 'Producto 1',
        href: '#contacto',
        imageFit: 'contain',
      },
      {
        id: 'producto-2',
        title: 'Producto 2',
        description: 'Descripción del producto o servicio destacado número dos.',
        image: '/images/product-2.webp',
        imageAlt: 'Producto 2',
        href: '#contacto',
        imageFit: 'contain',
      },
      {
        id: 'producto-3',
        title: 'Producto 3',
        description: 'Descripción del producto o servicio destacado número tres.',
        image: '/images/product-3.webp',
        imageAlt: 'Producto 3',
        href: '#contacto',
        imageFit: 'contain',
      },
      {
        id: 'producto-4',
        title: 'Producto 4',
        description: 'Descripción del producto o servicio destacado número cuatro.',
        image: '/images/product-4.webp',
        imageAlt: 'Producto 4',
        href: '#contacto',
        imageFit: 'contain',
      },
      {
        id: 'producto-5',
        title: 'Producto 5',
        description: 'Descripción del producto o servicio destacado número cinco.',
        image: '/images/product-5.webp',
        imageAlt: 'Producto 5',
        href: '#contacto',
        imageFit: 'contain',
      },
      {
        id: 'producto-6',
        title: 'Producto 6',
        description: 'Descripción adicional visible al expandir el catálogo.',
        image: '/images/product-6.webp',
        imageAlt: 'Producto 6',
        href: '#contacto',
        imageFit: 'cover',
      },
      {
        id: 'producto-7',
        title: 'Producto 7',
        description: 'Otro producto adicional para demostrar el botón ver más.',
        image: '/images/product-7.webp',
        imageAlt: 'Producto 7',
        href: '#contacto',
        imageFit: 'cover',
      },
    ],
  },

  capacity: {
    eyebrow: 'Capacidad',
    title: 'Listos para atender proyectos de cualquier escala.',
    description: 'Describe tu infraestructura, equipo o cobertura geográfica.',
    image: '/images/capacity.webp',
    imageAlt: 'Imagen de capacidad operativa',
    features: [
      'Infraestructura moderna',
      'Cobertura regional',
      'Volúmenes flexibles',
      'Soporte dedicado',
    ],
  },

  about: {
    eyebrow: 'Sobre nosotros',
    title: 'Más que un proveedor, un aliado estratégico.',
    description:
      'Historia de la empresa, misión general y relación con el mercado. Dos o tres oraciones.',
    ctaLabel: 'Conoce nuestra historia',
    identity: [
      {
        id: 'mission',
        title: 'Misión',
        description: 'Qué hace tu empresa y para quién.',
        icon: 'mission',
      },
      {
        id: 'vision',
        title: 'Visión',
        description: 'Hacia dónde se dirige tu organización a largo plazo.',
        icon: 'vision',
      },
      {
        id: 'purpose',
        title: 'Propósito',
        description: 'El impacto que buscas generar en tu industria o comunidad.',
        icon: 'purpose',
      },
    ],
    valuesLabel: 'Valores que nos definen:',
    values: [
      { id: 'compliance', label: 'Cumplimiento', icon: 'compliance' },
      { id: 'integrity', label: 'Integridad', icon: 'integrity' },
      { id: 'service', label: 'Servicio', icon: 'service' },
      { id: 'commitment', label: 'Compromiso', icon: 'commitment' },
      { id: 'legacy', label: 'Legado', icon: 'legacy' },
    ],
  },

  cta: {
    eyebrow: '¿Listo para empezar?',
    title: 'Hablemos de tu próximo proyecto.',
    button: { label: 'Contactar ahora', href: 'mailto:contacto@tu-marca.com' },
    email: 'contacto@tu-marca.com',
  },

  footer: {
    description: 'Resumen breve de tu empresa para el pie de página.',
    linkGroups: [
      {
        title: 'Soluciones',
        links: [
          { label: 'Línea 1', href: '#productos' },
          { label: 'Línea 2', href: '#productos' },
          { label: 'Línea 3', href: '#productos' },
        ],
      },
      {
        title: 'Empresa',
        links: [
          { label: 'Nosotros', href: '#nosotros' },
          { label: 'Misión y visión', href: '#nosotros' },
          { label: 'Experiencia', href: '#experiencia' },
        ],
      },
    ],
    contact: {
      phone: '55 0000 0000',
      email: 'contacto@tu-marca.com',
      formHref: '#contacto',
    },
    copyright: '© 2026 Tu Marca. Todos los derechos reservados.',
    legal: [
      { label: 'Aviso de privacidad', href: '#contacto' },
      { label: 'Términos y condiciones', href: '#contacto' },
    ],
  },
}
