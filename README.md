# Landing Page Template

Plantilla reutilizable para landings de **una sola página** (sin router). Basada en el stack de producción usado en Conciron: React 19, TypeScript, Vite 8, Tailwind v4, SEO/Lighthouse optimizado.

## Inicio rápido

```bash
git clone <tu-repo-plantilla> mi-cliente-landing
cd mi-cliente-landing
npm install
npm run generate:placeholders   # imágenes de desarrollo
npm run dev
```

## Nuevo cliente en 5 pasos

```bash
npm run setup -- \
  --name "Acme Corp" \
  --slug "acme-landing" \
  --url "https://tu-usuario.github.io/acme-landing" \
  --email "hola@acme.com"
```

Luego:

1. Sustituir imágenes en `public/images/` → `npm run optimize-images`
2. Editar textos en `src/data/siteContent.ts`
3. Ajustar colores en `src/index.css` (`@theme`)
4. Activar/ocultar secciones en `src/config/sections.ts`
5. `npm run test && npm run build` → deploy

Guía completa: [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md)

## Arquitectura

```
src/
├── config/
│   ├── site.ts          # SEO, URL, anchors requeridos
│   └── sections.ts      # Qué secciones mostrar y en qué orden
├── data/siteContent.ts  # ⭐ Contenido principal (textos, imágenes, CTAs)
├── components/
│   ├── layout/          # Header, Footer
│   ├── sections/        # Bloques de la página
│   ├── seo/             # JSON-LD, skip link
│   └── ui/              # Button, Card, ProductCard…
└── lib/                 # Utilidades, validación, structured data
```

### Qué tocar por cliente

| Archivo | Qué cambia |
|---------|------------|
| `src/data/siteContent.ts` | Textos, rutas de imágenes, navegación, productos |
| `src/config/site.ts` | URL, título SEO, email, teléfono |
| `src/index.css` | Colores de marca (`@theme`) |
| `src/config/sections.ts` | Secciones visibles |
| `vite.config.ts` | `base` para GitHub Pages |
| `public/images/` | Logos y fotos |

### Qué no tocar (engine)

`components/`, `hooks/`, `lib/`, `seo/` — compartidos entre todos los clientes.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor local |
| `npm run build` | Build producción |
| `npm run test` | Tests (34) |
| `npm run setup` | Configurar nombre, slug y URL |
| `npm run generate:placeholders` | Imágenes WebP de desarrollo |
| `npm run optimize-images` | Comprimir JPG/PNG → WebP |

## Deploy (GitHub Pages)

1. Crear repo en GitHub
2. Ejecutar `npm run setup` con el **slug exacto del repo** (define `base` en Vite)
3. Settings → Pages → GitHub Actions
4. Push a `main`

> Si publicas este repo plantilla en `landing-template`, el `base` debe ser `/landing-template/` (ya configurado en producción).

## Relación con Conciron

Este repo es la **plantilla maestra**. El sitio de Conciron vive en su propio repositorio (`conciron-landing`) como implementación de referencia.

**Ejemplo de cliente generado desde la plantilla:** [nova-industrial-landing](https://github.com/StuartGa/nova-industrial-landing) · [Demo](https://stuartga.github.io/nova-industrial-landing/)

## Stack

React 19 · TypeScript · Vite 8 · Tailwind CSS v4 · Vitest · @fontsource (Manrope + Work Sans)
