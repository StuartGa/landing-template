#!/usr/bin/env node
/**
 * Bootstraps a new client project from this template.
 *
 * Usage:
 *   npm run setup -- --name "Acme Corp" --slug "acme-landing" --url "https://user.github.io/acme-landing"
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

function parseArgs(argv) {
  const args = {}
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i]
    if (key.startsWith('--')) {
      args[key.slice(2)] = argv[i + 1]
      i++
    }
  }
  return args
}

const { name, slug, url, email = 'contacto@example.com' } = parseArgs(process.argv.slice(2))

if (!name || !slug || !url) {
  console.error(`
Usage: npm run setup -- --name "Tu Marca" --slug "tu-repo" --url "https://usuario.github.io/tu-repo"

Optional:
  --email "contacto@tu-marca.com"
`)
  process.exit(1)
}

const basePath = slug.startsWith('/') ? slug : `/${slug}/`
const root = process.cwd()

async function replaceInFile(relativePath, replacements) {
  const filePath = path.join(root, relativePath)
  let content = await readFile(filePath, 'utf8')
  for (const [from, to] of replacements) {
    content = content.split(from).join(to)
  }
  await writeFile(filePath, content)
}

const title = `${name} — Landing Page`

await replaceInFile('package.json', [['"name": "conciron-web"', `"name": "${slug}"`], ['"name": "landing-template"', `"name": "${slug}"`]])
await replaceInFile('vite.config.ts', [["base: '/tu-repo/'", `base: '${basePath}'`], ["base: '/conciron-landing/'", `base: '${basePath}'`]])
await replaceInFile('src/config/site.ts', [
  ["name: 'Tu Marca'", `name: '${name}'`],
  ["legalName: 'Tu Marca S.A. de C.V.'", `legalName: '${name}'`],
  [`title: 'Tu Marca — Soluciones para tu industria'`, `title: '${title}'`],
  ["url: 'https://tu-usuario.github.io/tu-repo'", `url: '${url.replace(/\/$/, '')}'`],
  ["email: 'contacto@tu-marca.com'", `email: '${email}'`],
  ["basePath: '/tu-repo/'", `basePath: '${basePath}'`],
])
await replaceInFile('src/data/siteContent.ts', [
  ["name: 'Tu Marca'", `name: '${name}'`],
  ['contacto@tu-marca.com', email],
  ['© 2026 Tu Marca.', `© ${new Date().getFullYear()} ${name}.`],
])
await replaceInFile('index.html', [
  ['Tu Marca — Soluciones Estructurales', title],
  ['https://stuartga.github.io/conciron-landing/', `${url.replace(/\/$/, '')}/`],
  ['https://tu-usuario.github.io/tu-repo', url.replace(/\/$/, '')],
])
await replaceInFile('public/manifest.webmanifest', [
  ['Tu Marca', name],
  ['/tu-repo/', basePath],
  ['/conciron-landing/', basePath],
])
await replaceInFile('public/sitemap.xml', [
  ['https://stuartga.github.io/conciron-landing/', `${url.replace(/\/$/, '')}/`],
  ['https://tu-usuario.github.io/tu-repo/', `${url.replace(/\/$/, '')}/`],
])
await replaceInFile('public/robots.txt', [
  ['conciron-landing', slug.replace(/^\//, '').replace(/\/$/, '')],
  ['tu-repo', slug.replace(/^\//, '').replace(/\/$/, '')],
])

console.log(`
Setup complete for "${name}"

Next steps:
  1. Replace images in public/images/ (then: npm run optimize-images)
  2. Edit src/data/siteContent.ts with final copy
  3. Adjust colors in src/index.css (@theme)
  4. npm run dev
  5. Create GitHub repo "${slug}" and enable Pages
`)
